import { createHash } from 'node:crypto'
import { isIP } from 'node:net'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'
import type { EmailMode, LiveContactConfig } from './contact-env.ts'
import type { ContactFormType } from './contact-validation.ts'

const WINDOW_MS = 10 * 60 * 1000
const TURNSTILE_TOKEN_TTL_SECONDS = 10 * 60

type MemoryLimit = { count: number; resetAt: number }
type TurnstileVerification = { success: boolean; hostname?: string; action?: string }

export class RateLimitUnavailableError extends Error {
  constructor() {
    super('The enquiry rate limiter is unavailable.')
    this.name = 'RateLimitUnavailableError'
  }
}

const testLimits = new Map<string, MemoryLimit>()
const testTurnstileTokens = new Map<string, number>()

export function getClientIp(request: Request, trustCloudflareProxy: boolean): string | null {
  if (!trustCloudflareProxy) return null
  const address = request.headers.get('cf-connecting-ip')?.trim()
  return address && isIP(address) ? address : null
}

export async function takeEnquiryRateLimit(
  formType: ContactFormType,
  clientIp: string | null,
  mode: EmailMode,
  config?: LiveContactConfig,
) {
  const identifier = clientIp ?? 'unknown'
  const limit = formType === 'contact' ? 5 : 10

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
    const redis = new Redis({ url: config.upstashRestUrl, token: config.upstashRestToken })
    const limiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(limit, '10 m'),
      prefix: `sihleb:enquiry:${formType}`,
      analytics: false,
      timeout: 0,
    })
    const result = await limiter.limit(identifier)
    return { success: result.success, resetAt: result.reset }
  } catch {
    throw new RateLimitUnavailableError()
  }
}

export async function verifyTurnstile(
  token: string,
  formType: ContactFormType,
  clientIp: string | null,
  allowedOrigins: string[],
  mode: EmailMode,
  config?: LiveContactConfig,
): Promise<TurnstileVerification> {
  if (mode === 'test') {
    if (!token) return { success: false }
    return {
      success: true,
      hostname: new URL(allowedOrigins[0]).hostname,
      action: formType,
    }
  }

  if (mode !== 'live' || !config) return { success: false }

  const body = new URLSearchParams({
    secret: config.turnstileSecretKey,
    response: token,
  })
  if (clientIp) body.set('remoteip', clientIp)

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) return { success: false }

    const result: unknown = await response.json()
    if (typeof result !== 'object' || result === null || Array.isArray(result)) return { success: false }
    const record = result as Record<string, unknown>
    return {
      success: record.success === true,
      hostname: typeof record.hostname === 'string' ? record.hostname.toLowerCase() : undefined,
      action: typeof record.action === 'string' ? record.action : undefined,
    }
  } catch {
    return { success: false }
  }
}

export async function claimTurnstileToken(
  token: string,
  mode: EmailMode,
  config?: LiveContactConfig,
): Promise<boolean> {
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
  } catch {
    throw new RateLimitUnavailableError()
  }
}
