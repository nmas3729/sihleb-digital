import { auditWebsite, MAX_URL_LENGTH, normalizeAuditUrl, SCAN_TIMEOUT_MS, WebsiteAuditError } from '@/lib/website-audit'
import type { WebsiteAuditErrorResponse } from '@/lib/website-audit-types'

export const runtime = 'nodejs'

const MAX_REQUEST_BYTES = 4096
const RATE_WINDOW_MS = 60 * 60 * 1000
const MAX_REQUESTS_PER_PROCESS_WINDOW = 30
const MAX_CONCURRENT_REQUESTS = 2

type LimiterState = {
  windowStartedAt: number
  requestCount: number
  activeRequests: number
}

type GlobalWithAuditLimiter = typeof globalThis & {
  __sihlebWebsiteAuditLimiter?: LimiterState
}

function getLimiterState() {
  const globalWithLimiter = globalThis as GlobalWithAuditLimiter
  const now = Date.now()
  let state = globalWithLimiter.__sihlebWebsiteAuditLimiter

  if (!state) {
    state = { windowStartedAt: now, requestCount: 0, activeRequests: 0 }
    globalWithLimiter.__sihlebWebsiteAuditLimiter = state
  } else if (now - state.windowStartedAt >= RATE_WINDOW_MS) {
    state.windowStartedAt = now
    state.requestCount = 0
  }

  return state
}

function acquireAuditSlot() {
  const state = getLimiterState()
  if (state.activeRequests >= MAX_CONCURRENT_REQUESTS) {
    throw new WebsiteAuditError('rate_limited', 429, 'The checker is busy. Please wait a little while and try again.', 60)
  }
  if (state.requestCount >= MAX_REQUESTS_PER_PROCESS_WINDOW) {
    const retryAfter = Math.max(1, Math.ceil((state.windowStartedAt + RATE_WINDOW_MS - Date.now()) / 1000))
    throw new WebsiteAuditError('rate_limited', 429, 'The checker has reached its temporary request limit. Please try again later.', retryAfter)
  }

  state.activeRequests += 1
  state.requestCount += 1
  return () => {
    state.activeRequests = Math.max(0, state.activeRequests - 1)
  }
}

function errorResponse(error: WebsiteAuditError, retryAfter?: number) {
  const payload: WebsiteAuditErrorResponse = {
    error: { code: error.code, message: error.message },
  }
  const headers = new Headers({
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  })
  if (retryAfter !== undefined) headers.set('Retry-After', String(retryAfter))
  return Response.json(payload, { status: error.status, headers })
}

async function readJsonBody(request: Request): Promise<unknown> {
  const mediaType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase()
  if (mediaType !== 'application/json') {
    throw new WebsiteAuditError('invalid_request', 400, 'Send the website address as JSON.')
  }

  const declaredLength = Number(request.headers.get('content-length'))
  if (Number.isFinite(declaredLength) && declaredLength > MAX_REQUEST_BYTES) {
    throw new WebsiteAuditError('invalid_request', 413, 'The request is too large.')
  }

  if (!request.body) throw new WebsiteAuditError('invalid_request', 400, 'The request body is missing.')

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
        throw new WebsiteAuditError('invalid_request', 413, 'The request is too large.')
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
    throw new WebsiteAuditError('invalid_request', 400, 'The request body must be valid JSON.')
  }
}

function validatePayload(value: unknown) {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new WebsiteAuditError('invalid_request', 400, 'The request must include a website address.')
  }

  const payload = value as Record<string, unknown>
  if (typeof payload.url !== 'string' || payload.url.length === 0 || payload.url.length > MAX_URL_LENGTH) {
    throw new WebsiteAuditError('invalid_request', 400, 'Enter a website address up to 2,048 characters long.')
  }
  if (typeof payload.consent !== 'boolean') {
    throw new WebsiteAuditError('invalid_request', 400, 'Confirm that you are authorised to check this website.')
  }
  if (payload.consent !== true) {
    throw new WebsiteAuditError('consent_required', 403, 'Confirm that you own or are authorised to check this website.')
  }
  if (payload.honeypot !== undefined && typeof payload.honeypot !== 'string') {
    throw new WebsiteAuditError('invalid_request', 400, 'The request could not be processed.')
  }
  if (typeof payload.honeypot === 'string' && payload.honeypot.trim() !== '') {
    throw new WebsiteAuditError('invalid_request', 400, 'The request could not be processed.')
  }

  return payload.url
}

export async function POST(request: Request) {
  let releaseSlot: (() => void) | undefined

  try {
    const payload = validatePayload(await readJsonBody(request))
    const url = normalizeAuditUrl(payload).href
    releaseSlot = acquireAuditSlot()

    const timeoutSignal = AbortSignal.timeout(SCAN_TIMEOUT_MS)
    const signal = AbortSignal.any([request.signal, timeoutSignal])
    const result = await auditWebsite(url, signal)
    return Response.json(result, {
      headers: {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (error) {
    if (request.signal.aborted) return new Response(null, { status: 499 })
    if (error instanceof WebsiteAuditError) {
      return errorResponse(error, error.retryAfterSeconds)
    }

    console.error('Website-check API failed unexpectedly.')
    return errorResponse(
      new WebsiteAuditError('internal_error', 500, 'The website check could not be completed. Please try again later.'),
    )
  } finally {
    releaseSlot?.()
  }
}
