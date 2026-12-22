export type ContactFormApiError = {
  code?: string
  message?: string
  fields: Record<string, string>
}

export function getContactFormApiError(result: unknown, allowedFields: readonly string[]): ContactFormApiError {
  if (typeof result !== 'object' || result === null || Array.isArray(result) || !('error' in result)) {
    return { fields: {} }
  }

  const error = result.error
  if (typeof error !== 'object' || error === null || Array.isArray(error)) {
    return { fields: {} }
  }

  const code = 'code' in error && typeof error.code === 'string' ? error.code : undefined
  const message = 'message' in error && typeof error.message === 'string' ? error.message : undefined
  const rawFields: Record<string, unknown> | undefined = 'fields' in error && typeof error.fields === 'object' && error.fields !== null && !Array.isArray(error.fields)
    ? error.fields as Record<string, unknown>
    : undefined
  const fields: Record<string, string> = {}

  if (rawFields) {
    for (const field of allowedFields) {
      if (field in rawFields && typeof rawFields[field] === 'string') fields[field] = rawFields[field]
    }
  }

  return { code, message, fields }
}