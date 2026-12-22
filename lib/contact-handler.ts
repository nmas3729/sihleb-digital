import { ContactConfigurationError, getAllowedOrigins, getEmailMode, getLiveContactConfig, shouldTrustCloudflareProxy, type EmailMode, type LiveContactConfig } from './contact-env.ts'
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
  ) => Promise<{ success: boolean; hostname?: string; action?: string }>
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

export function createContactPostHandler(dependencies: ContactHandlerDependencies = defaultDependencies) {
  return async function POST(request: Request) {
    const mode = dependencies.getEmailMode()
    if (mode === 'disabled') return unavailableResponse()

    try {
      const origins = dependencies.getAllowedOrigins()
      if (!validateOrigin(request.headers.get('origin'), origins)) {
        return errorResponse(contactError(403, 'origin_not_allowed', 'This enquiry request could not be accepted.'))
      }

      const { enquiry, turnstileToken } = parseEnquiry(await readJsonBody(request))
      const clientIp = dependencies.getClientIp(request, dependencies.getTrustCloudflareProxy())
      const config = mode === 'live' ? dependencies.getLiveContactConfig() : undefined
      const rateLimit = await dependencies.takeRateLimit(enquiry.formType, clientIp, mode, config)
      if (!rateLimit.success) {
        const retryAfterSeconds = Math.max(1, Math.ceil((rateLimit.resetAt - Date.now()) / 1000))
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
        return errorResponse(contactError(
          403,
          'turnstile_failed',
          'The security check could not be verified. Please try again.',
        ))
      }

      if (!await dependencies.claimTurnstileToken(turnstileToken, mode, config)) {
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
      if (error instanceof ContactRequestError) return errorResponse(error)
      if (error instanceof ContactValidationError) {
        return errorResponse(contactError(400, 'validation_error', error.message, undefined, error.fields))
      }
      if (error instanceof ContactConfigurationError || error instanceof RateLimitUnavailableError) {
        return errorResponse(contactError(503, 'service_unavailable', 'The enquiry service is temporarily unavailable. Please try again later.'))
      }
      if (error instanceof EnquiryDeliveryError) {
        return errorResponse(contactError(502, 'delivery_failed', 'Your enquiry could not be sent. Please try again later.'))
      }

      console.error('Contact enquiry processing failed unexpectedly.')
      return errorResponse(contactError(500, 'internal_error', 'Your enquiry could not be processed. Please try again later.'))
    }
  }
}
