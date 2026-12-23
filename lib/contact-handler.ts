import { ContactConfigurationError, getAllowedOrigins, getEmailMode, getLiveContactConfig, shouldTrustCloudflareProxy, type EmailMode, type LiveContactConfig } from './contact-env.ts'
import { getSafeErrorDetails, logContactDiagnostic } from './contact-diagnostics.ts'
import { deliverEnquiry, EnquiryDeliveryError } from './contact-delivery.ts'
import { claimTurnstileToken, getClientIp, RateLimitUnavailableError, takeEnquiryRateLimit, verifyTurnstile } from './contact-security.ts'
import { ContactValidationError, parseEnquiry, type ContactFormType, type Enquiry } from './contact-validation.ts'

const MAX_REQUEST_BYTES = 32 * 1024

type HandlerError = {
  status: number
  code: string
  message: string
  retryAfterSeconds?: number
  fields?: Record<string, string>
}

class ContactRequestError extends Error implements HandlerError {
  readonly status: number
  readonly code: string
  readonly retryAfterSeconds?: number

  constructor(
    status: number,
    code: string,
    message: string,
    retryAfterSeconds?: number,
  ) {
    super(message)
    this.name = 'ContactRequestError'
    this.status = status
    this.code = code
    this.retryAfterSeconds = retryAfterSeconds
  }
}

type ContactHandlerDependencies = {
  getEmailMode: () => EmailMode
  getAllowedOrigins: () => string[]
  getTrustCloudflareProxy: () => boolean
  getLiveContactConfig: () => LiveContactConfig
  getClientIp: (request: Request, trustCloudflareProxy: boolean) => string | null
  takeRateLimit: (
    formType: ContactFormType,
    clientIp: string | null,
    mode: EmailMode,
    config?: LiveContactConfig,
  ) => Promise<{ success: boolean; resetAt: number }>
  verifyTurnstile: (
    token: string,
    formType: ContactFormType,
    clientIp: string | null,
    allowedOrigins: string[],
    mode: EmailMode,
    config?: LiveContactConfig,
  ) => Promise<{ success: boolean; hostname?: string; action?: string; errorCodes?: string[] }>
  claimTurnstileToken: (token: string, mode: EmailMode, config?: LiveContactConfig) => Promise<boolean>
  deliverEnquiry: (enquiry: Enquiry, mode: EmailMode, config?: LiveContactConfig) => Promise<'sent' | 'mocked'>
}

const defaultDependencies: ContactHandlerDependencies = {
  getEmailMode,
  getAllowedOrigins,
  getTrustCloudflareProxy: shouldTrustCloudflareProxy,
  getLiveContactConfig,
  getClientIp,
  takeRateLimit: takeEnquiryRateLimit,
  verifyTurnstile,
  claimTurnstileToken,
  deliverEnquiry,
}

function errorResponse(error: HandlerError) {
  const headers = new Headers({
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  if (error.retryAfterSeconds !== undefined) headers.set('Retry-After', String(error.retryAfterSeconds))
  return Response.json({
    error: {
      code: error.code,
      message: error.message,
      ...(error.fields ? { fields: error.fields } : {}),
    },
  }, { status: error.status, headers })
}

function contactError(
  status: number,
  code: string,
  message: string,
  retryAfterSeconds?: number,
  fields?: Record<string, string>,
): HandlerError {
  return { status, code, message, retryAfterSeconds, fields }
}

async function readJsonBody(request: Request): Promise<unknown> {
  const mediaType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase()
  if (mediaType !== 'application/json') {
    throw new ContactRequestError(415, 'unsupported_media_type', 'Send the enquiry as JSON.')
  }

  const declaredLength = Number(request.headers.get('content-length'))
  if (Number.isFinite(declaredLength) && declaredLength > MAX_REQUEST_BYTES) {
    throw new ContactRequestError(413, 'request_too_large', 'The request is too large.')
  }
  if (!request.body) throw new ContactRequestError(400, 'invalid_request', 'The request body is invalid.')

  const reader = request.body.getReader()
  const chunks: Uint8Array[] = []
  let totalBytes = 0
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      totalBytes += value.byteLength
      if (totalBytes > MAX_REQUEST_BYTES) {
        await reader.cancel()
        throw new ContactRequestError(413, 'request_too_large', 'The request is too large.')
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }

  try {
    const bytes = Buffer.concat(chunks.map((chunk) => Buffer.from(chunk)), totalBytes)
    return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes)) as unknown
  } catch {
    throw new ContactRequestError(400, 'invalid_request', 'The request body must be valid JSON.')
  }
}

function validateOrigin(originHeader: string | null, allowedOrigins: string[]) {
  if (!originHeader) return false
  try {
    const origin = new URL(originHeader)
    return origin.origin === originHeader && allowedOrigins.includes(origin.origin)
  } catch {
    return false
  }
}

function allowedTurnstileHostname(hostname: string | undefined, origins: string[]) {
  if (!hostname) return false
  const allowedHosts = new Set(origins.map((origin) => new URL(origin).hostname.toLowerCase()))
  return allowedHosts.has(hostname.toLowerCase())
}

function unavailableResponse() {
  return errorResponse(contactError(
    503,
    'unavailable',
    'Email enquiries are temporarily unavailable. Please use the separate WhatsApp option or try again later.',
  ))
}

let configurationLogged = false

function normalizedHostnames(origins: string[]) {
  return [...new Set(origins.flatMap((origin) => {
    try {
      const hostname = new URL(origin).hostname.toLowerCase()
      return /^[a-z0-9.-]{1,253}$/.test(hostname) ? [hostname] : []
    } catch {
      return []
    }
  }))].sort()
}

function getOriginHostname(origin: string | null) {
  if (!origin) return null
  try {
    const hostname = new URL(origin).hostname.toLowerCase()
    return /^[a-z0-9.-]{1,253}$/.test(hostname) ? hostname : null
  } catch {
    return null
  }
}

function safeEmailModeValue(value: string | undefined) {
  if (value === undefined) return 'missing'
  const trimmed = value.trim()
  if (!trimmed) return 'empty'
  if (trimmed === 'test' || trimmed === 'live') return trimmed

  const words = trimmed.split(/\s+/)
  return words.length <= 3 && words.every((word) => /^[A-Za-z0-9_-]{1,24}$/.test(word))
    ? trimmed
    : '<unexpected>'
}

function logContactConfiguration(mode: EmailMode) {
  if (configurationLogged) return
  configurationLogged = true

  const configuredOrigins = process.env.ALLOWED_ORIGINS?.trim()
  const allowedHostnames = normalizedHostnames(
    configuredOrigins
      ? configuredOrigins.split(',').map((origin) => origin.trim())
      : [process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim() || 'https://sihleb.co.za'],
  )

  logContactDiagnostic('info', 'configuration', {
    mode,
    envPresent: {
      RESEND_API_KEY: Boolean(process.env.RESEND_API_KEY?.trim()),
      CONTACT_EMAIL: Boolean(process.env.CONTACT_EMAIL?.trim()),
      RESEND_FROM_EMAIL: Boolean(process.env.RESEND_FROM_EMAIL?.trim()),
      TURNSTILE_SECRET_KEY: Boolean(process.env.TURNSTILE_SECRET_KEY?.trim()),
      NEXT_PUBLIC_TURNSTILE_SITE_KEY: Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim()),
      UPSTASH_REDIS_REST_URL: Boolean(process.env.UPSTASH_REDIS_REST_URL?.trim()),
      UPSTASH_REDIS_REST_TOKEN: Boolean(process.env.UPSTASH_REDIS_REST_TOKEN?.trim()),
    },
    allowedHostnames,
    trustCloudflareProxy: process.env.TRUST_CLOUDFLARE_PROXY === 'true',
    devSecurityBypass: process.env.NODE_ENV !== 'production'
      && process.env.CONTACT_DEV_BYPASS_SECURITY === 'true',
  })
}

function safeTurnstileErrorCodes(errorCodes: string[] | undefined) {
  return (errorCodes ?? [])
    .filter((code) => /^[a-z0-9_-]{1,64}$/i.test(code))
    .slice(0, 10)
}

function safeTurnstileAction(action: string | undefined) {
  return action && /^[a-z0-9_-]{1,64}$/i.test(action) ? action : null
}

export function createContactPostHandler(dependencies: ContactHandlerDependencies = defaultDependencies) {
  return async function POST(request: Request) {
    const mode = dependencies.getEmailMode()
    logContactConfiguration(mode)
    if (mode === 'disabled') {
      logContactDiagnostic('warn', 'email_mode_missing_or_disabled', {
        rawEmailMode: safeEmailModeValue(process.env.EMAIL_MODE),
      })
      return unavailableResponse()
    }

    let sensitiveRequestValues: string[] = []
    try {
      const origins = dependencies.getAllowedOrigins()
      if (!validateOrigin(request.headers.get('origin'), origins)) {
        logContactDiagnostic('warn', 'origin_rejected', {
          receivedHostname: getOriginHostname(request.headers.get('origin')),
          allowedHostnames: normalizedHostnames(origins),
        })
        return errorResponse(contactError(403, 'origin_not_allowed', 'This enquiry request could not be accepted.'))
      }

      const { enquiry, turnstileToken } = parseEnquiry(await readJsonBody(request))
      sensitiveRequestValues = [
        ...Object.values(enquiry).filter((value): value is string => typeof value === 'string'),
        turnstileToken,
      ]
      const clientIp = dependencies.getClientIp(request, dependencies.getTrustCloudflareProxy())
      const config = mode === 'live' ? dependencies.getLiveContactConfig() : undefined
      const rateLimit = await dependencies.takeRateLimit(enquiry.formType, clientIp, mode, config)
      if (!rateLimit.success) {
        const retryAfterSeconds = Math.max(1, Math.ceil((rateLimit.resetAt - Date.now()) / 1000))
        logContactDiagnostic('warn', 'rate_limited', {
          formType: enquiry.formType,
          retryAfterSeconds,
        })
        return errorResponse(contactError(
          429,
          'rate_limited',
          'Too many enquiries have been sent. Please wait a little while and try again.',
          retryAfterSeconds,
        ))
      }

      const verification = await dependencies.verifyTurnstile(
        turnstileToken,
        enquiry.formType,
        clientIp,
        origins,
        mode,
        config,
      )
      if (
        !verification.success
        || !allowedTurnstileHostname(verification.hostname, origins)
        || verification.action !== enquiry.formType
      ) {
        const hostname = getOriginHostname(
          verification.hostname ? `https://${verification.hostname}` : null,
        )
        logContactDiagnostic('warn', 'turnstile_failed', {
          errorCodes: safeTurnstileErrorCodes(verification.errorCodes),
          expectedAction: enquiry.formType,
          returnedAction: safeTurnstileAction(verification.action),
          actionMatchesExpected: verification.action === enquiry.formType,
          returnedHostname: hostname,
          hostnameMatchesAllowed: allowedTurnstileHostname(verification.hostname, origins),
        })
        return errorResponse(contactError(
          403,
          'turnstile_failed',
          'The security check could not be verified. Please try again.',
        ))
      }

      if (!await dependencies.claimTurnstileToken(turnstileToken, mode, config)) {
        logContactDiagnostic('warn', 'turnstile_failed', {
          failure: 'token_reused',
          expectedAction: enquiry.formType,
          returnedAction: null,
          actionMatchesExpected: false,
          returnedHostname: null,
          hostnameMatchesAllowed: false,
        })
        return errorResponse(contactError(
          403,
          'turnstile_reused',
          'The security check has expired. Please try again.',
        ))
      }

      const delivery = await dependencies.deliverEnquiry(enquiry, mode, config)
      if (delivery === 'mocked') {
        return Response.json({ status: 'mocked' }, {
          status: 202,
          headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
        })
      }

      return Response.json({ status: 'sent' }, {
        headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
      })
    } catch (error) {
      if (error instanceof ContactRequestError) {
        if (error.code === 'unsupported_media_type') {
          logContactDiagnostic('warn', 'method_or_content_type_rejected', { method: request.method })
        } else if (error.code === 'request_too_large') {
          logContactDiagnostic('warn', 'body_too_large')
        } else {
          logContactDiagnostic('warn', 'invalid_request')
        }
        return errorResponse(error)
      }
      if (error instanceof ContactValidationError) {
        logContactDiagnostic('warn', 'validation_failed', {
          fieldNames: Object.keys(error.fields),
        })
        return errorResponse(contactError(400, 'validation_error', error.message, undefined, error.fields))
      }
      if (error instanceof ContactConfigurationError) {
        logContactDiagnostic('error', 'config_load_failed', {
          failedKeys: error.failedKeys,
        })
        return errorResponse(contactError(503, 'service_unavailable', 'The enquiry service is temporarily unavailable. Please try again later.'))
      }
      if (error instanceof RateLimitUnavailableError) {
        logContactDiagnostic('error', 'rate_limit_unavailable', getSafeErrorDetails(error))
        return errorResponse(contactError(503, 'service_unavailable', 'The enquiry service is temporarily unavailable. Please try again later.'))
      }
      if (error instanceof EnquiryDeliveryError) {
        logContactDiagnostic('error', 'delivery_failed')
        return errorResponse(contactError(502, 'delivery_failed', 'Your enquiry could not be sent. Please try again later.'))
      }

      logContactDiagnostic('error', 'unexpected_error', getSafeErrorDetails(error, sensitiveRequestValues))
      return errorResponse(contactError(500, 'internal_error', 'Your enquiry could not be processed. Please try again later.'))
    }
  }
}
