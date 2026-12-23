export type TurnstileVerification = {
  success: boolean
  httpStatus: number
  hostname?: string
  action?: string
  errorCodes?: string[]
}

export class TurnstileVerificationUnavailableError extends Error {
  constructor() {
    super('Cloudflare Turnstile verification is unavailable.')
    this.name = 'TurnstileVerificationUnavailableError'
  }
}

export async function verifyTurnstileToken(
  token: string,
  secretKey: string,
  remoteIp: string | null,
): Promise<TurnstileVerification> {
  const body = new URLSearchParams({ secret: secretKey, response: token })
  if (remoteIp) body.set('remoteip', remoteIp)

  let response: Response
  try {
    response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      cache: 'no-store',
      signal: AbortSignal.timeout(5000),
    })
  } catch {
    throw new TurnstileVerificationUnavailableError()
  }

  let result: unknown
  try {
    result = await response.json()
  } catch {
    throw new TurnstileVerificationUnavailableError()
  }

  if (typeof result !== 'object' || result === null || Array.isArray(result)) {
    throw new TurnstileVerificationUnavailableError()
  }

  const record = result as Record<string, unknown>
  const hostname = typeof record.hostname === 'string' ? record.hostname.toLowerCase() : undefined
  const action = typeof record.action === 'string' ? record.action : undefined
  const errorCodes = Array.isArray(record['error-codes'])
    ? record['error-codes'].filter((code): code is string => typeof code === 'string').slice(0, 10)
    : undefined

  return {
    success: response.ok && record.success === true,
    httpStatus: response.status,
    ...(hostname === undefined ? {} : { hostname }),
    ...(action === undefined ? {} : { action }),
    ...(errorCodes?.length ? { errorCodes } : {}),
  }
}
