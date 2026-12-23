function sanitizeDiagnosticText(value: string, sensitiveValues: string[] = []) {
  const configuredValues = [
    process.env.RESEND_API_KEY,
    process.env.CONTACT_EMAIL,
    process.env.RESEND_FROM_EMAIL,
    process.env.TURNSTILE_SECRET_KEY,
    process.env.UPSTASH_REDIS_REST_TOKEN,
    ...sensitiveValues,
  ].filter((configuredValue): configuredValue is string => Boolean(configuredValue))
  const redacted = configuredValues.reduce(
    (text, configuredValue) => text.split(configuredValue).join('<redacted>'),
    value,
  )

  return redacted
    .replace(/[\u0000-\u001F\u007F]+/g, ' ')
    .replace(/https?:\/\/[^\s"'<>]+/gi, '<url>')
    .replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, '<email>')
    .replace(/\bBearer\s+\S+/gi, 'Bearer <redacted>')
    .replace(/\b(?:re|sk|rk)_[A-Za-z0-9_-]{8,}\b/gi, '<redacted>')
    .replace(/\b[A-Za-z0-9_-]{32,}\b/g, '<redacted>')
    .replace(/\+?\d[\d ().-]{6,}\d/g, '<phone>')
    .slice(0, 200)
}

export function getSafeErrorDetails(error: unknown, sensitiveValues: string[] = []) {
  if (typeof error === 'string') {
    return { errorName: 'NonError', errorMessage: sanitizeDiagnosticText(error, sensitiveValues) }
  }
  if (typeof error !== 'object' || error === null) {
    return { errorName: 'UnknownError', errorMessage: 'Unknown failure' }
  }

  const record = error as Record<string, unknown>
  const errorName = typeof record.name === 'string' ? record.name : 'Error'
  const errorMessage = typeof record.message === 'string' ? record.message : ''
  const statusCode = typeof record.statusCode === 'number' ? record.statusCode : undefined

  return {
    errorName: sanitizeDiagnosticText(errorName, sensitiveValues),
    errorMessage: sanitizeDiagnosticText(errorMessage, sensitiveValues),
    ...(statusCode === undefined ? {} : { statusCode }),
  }
}

export function logContactDiagnostic(
  level: 'error' | 'warn' | 'info',
  reason: string,
  details: Record<string, unknown> = {},
) {
  const line = JSON.stringify({ scope: 'contact', reason, ...details })
  if (level === 'error') console.error(line)
  else if (level === 'warn') console.warn(line)
  else console.info(line)
}
