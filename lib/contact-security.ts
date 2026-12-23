import { createHash } from 'node:crypto'
import { Redis } from '@upstash/redis'
import { getSafeErrorDetails, logContactDiagnostic } from './contact-diagnostics.ts'
import { checkEnquiryRateLimit, RateLimitUnavailableError } from './ratelimit.ts'
import { getVisitorIp } from './request-ip.ts'
import { verifyTurnstileToken } from './turnstile.ts'
import { shouldTrustCloudflareProxy } from './contact-env.ts'
import type { EmailMode, LiveContactConfig } from './contact-env.ts'
import type { ContactFormType } from './contact-validation.ts'

const WINDOW_MS = 60 * 60 * 1000
const TURNSTILE_TOKEN_TTL_SECONDS = 10 * 60

type MemoryLimit = { count: number; resetAt: number }
type TurnstileVerification = { success: boolean; hostname?: string; action?: string; errorCodes?: string[] }

export { RateLimitUnavailableError }

const testLimits = new Map<string, MemoryLimit>()
const testTurnstileTokens = new Map<string, number>()

function isLocalDevSecurityBypassEnabled() {
  return process.env.NODE_ENV !== 'production'
    && process.env.CONTACT_DEV_BYPASS_SECURITY === 'true'
}

function logLocalDevSecurityBypass(operation: string) {
  logContactDiagnostic('warn', 'contact_dev_security_bypass', { operation })
}

export function getClientIp(request: Request): string | null {
  return getVisitorIp(request.headers, shouldTrustCloudflareProxy())
}

export async function takeEnquiryRateLimit(
  formType: ContactFormType,
  clientIp: string | null,
  mode: EmailMode,
  config?: LiveContactConfig,
) {
  if (isLocalDevSecurityBypassEnabled()) {
    logLocalDevSecurityBypass('rate_limit')
    return { success: true, resetAt: Date.now() + WINDOW_MS }
  }

  const identifier = clientIp ?? 'unknown'
  const limit = formType === 'contact' ? 5 : 3

  if (mode === 'test') {
    const now = Date.now()
    const key = `${formType}:${identifier}`
    const current = testLimits.get(key)
    if (!current || current.resetAt <= now) {
      testLimits.set(key, { count: 1, resetAt: now + WINDOW_MS })
      return { success: true, resetAt: now + WINDOW_MS }
    }
    if (current.count >= limit) return { success: false, resetAt: current.resetAt }
    current.count += 1
    return { success: true, resetAt: current.resetAt }
  }

  if (mode !== 'live' || !config) throw new RateLimitUnavailableError()

  try {
    const result = await checkEnquiryRateLimit(formType === 'contact' ? 'contact' : 'express', clientIp)
    return { success: result.success, resetAt: result.resetAt }
  } catch (error) {
    logContactDiagnostic('error', 'upstash_rate_limit_failed', getSafeErrorDetails(error, [
      config.upstashRestUrl,
      config.upstashRestToken,
      ...(clientIp ? [clientIp] : []),
    ]))
    throw new RateLimitUnavailableError()
  }
}

function safeTurnstileHostname(value: unknown) {
  if (typeof value !== 'string') return undefined
  const hostname = value.toLowerCase()
  return /^[a-z0-9.-]{1,253}$/.test(hostname) ? hostname : undefined
}

function safeTurnstileAction(value: unknown) {
  return typeof value === 'string' && /^[a-z0-9_-]{1,64}$/i.test(value) ? value : undefined
}

function safeTurnstileErrorCodes(value: unknown) {
  if (!Array.isArray(value)) return []
  return value
    .filter((code): code is string => typeof code === 'string' && /^[a-z0-9_-]{1,64}$/i.test(code))
    .slice(0, 10)
}

function hostnameMatchesOrigins(hostname: string | undefined, allowedOrigins: string[]) {
  if (!hostname) return false
  return allowedOrigins.some((origin) => {
    try {
      return new URL(origin).hostname.toLowerCase() === hostname
    } catch {
      return false
    }
  })
}

function logSiteverifyFailure(
  formType: ContactFormType,
  allowedOrigins: string[],
  details: {
    errorCodes?: string[]
    hostname?: string
    action?: string
    httpStatus?: number
    error?: unknown
    sensitiveValues?: string[]
  } = {},
) {
  const hostname = safeTurnstileHostname(details.hostname)
  const action = safeTurnstileAction(details.action)
  logContactDiagnostic('warn', 'turnstile_siteverify_failed', {
    ...(details.httpStatus === undefined ? {} : { httpStatus: details.httpStatus }),
    ...(details.error === undefined ? {} : getSafeErrorDetails(details.error, details.sensitiveValues)),
    errorCodes: details.errorCodes ?? [],
    expectedAction: formType,
    returnedAction: action ?? null,
    actionMatchesExpected: action === formType,
    returnedHostname: hostname ?? null,
    hostnameMatchesAllowed: hostnameMatchesOrigins(hostname, allowedOrigins),
  })
}

export async function verifyTurnstile(
  token: string,
  formType: ContactFormType,
  clientIp: string | null,
  allowedOrigins: string[],
  mode: EmailMode,
  config?: LiveContactConfig,
): Promise<TurnstileVerification> {
  if (isLocalDevSecurityBypassEnabled()) {
    logLocalDevSecurityBypass('turnstile_siteverify')
    return {
      success: true,
      hostname: new URL(allowedOrigins[0]).hostname,
      action: formType,
    }
  }

  if (mode === 'test') {
    if (!token) return { success: false }
    return {
      success: true,
      hostname: new URL(allowedOrigins[0]).hostname,
      action: formType,
    }
  }

  if (mode !== 'live' || !config) return { success: false }

  const sensitiveValues = [config.turnstileSecretKey, token, ...(clientIp ? [clientIp] : [])]

  try {
    const result = await verifyTurnstileToken(token, config.turnstileSecretKey, clientIp)
    const hostname = safeTurnstileHostname(result.hostname)
    const action = safeTurnstileAction(result.action)
    const errorCodes = safeTurnstileErrorCodes(result.errorCodes)

    if (!result.success) {
      logSiteverifyFailure(formType, allowedOrigins, {
        httpStatus: result.httpStatus,
        errorCodes,
        hostname,
        action,
      })
      if (!result.httpStatus || result.httpStatus < 200 || result.httpStatus >= 300) return { success: false }
      return {
        success: false,
        ...(result.hostname === undefined ? {} : { hostname: result.hostname }),
        ...(result.action === undefined ? {} : { action: result.action }),
        ...(errorCodes.length ? { errorCodes } : {}),
      }
    }

    return {
      success: true,
      ...(result.hostname === undefined ? {} : { hostname: result.hostname }),
      ...(result.action === undefined ? {} : { action: result.action }),
    }
  } catch (error) {
    logSiteverifyFailure(formType, allowedOrigins, { error, sensitiveValues })
    return { success: false }
  }
}

export async function claimTurnstileToken(
  token: string,
  mode: EmailMode,
  config?: LiveContactConfig,
): Promise<boolean> {
  if (isLocalDevSecurityBypassEnabled()) {
    logLocalDevSecurityBypass('turnstile_token_claim')
    return true
  }

  const hash = createHash('sha256').update(token).digest('hex')

  if (mode === 'test') {
    const now = Date.now()
    const existingExpiry = testTurnstileTokens.get(hash)
    for (const [key, expiry] of testTurnstileTokens) {
      if (expiry <= now) testTurnstileTokens.delete(key)
    }
    if (existingExpiry && existingExpiry > now) return false
    testTurnstileTokens.set(hash, now + TURNSTILE_TOKEN_TTL_SECONDS * 1000)
    return true
  }

  if (mode !== 'live' || !config) return false

  try {
    const redis = new Redis({ url: config.upstashRestUrl, token: config.upstashRestToken })
    const result = await redis.set(`sihleb:turnstile:used:${hash}`, '1', {
      ex: TURNSTILE_TOKEN_TTL_SECONDS,
      nx: true,
    })
    return result === 'OK'
  } catch (error) {
    logContactDiagnostic('error', 'upstash_token_claim_failed', getSafeErrorDetails(error, [
      config.upstashRestUrl,
      config.upstashRestToken,
      token,
    ]))
    throw new RateLimitUnavailableError()
  }
}
