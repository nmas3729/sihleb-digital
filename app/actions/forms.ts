'use server'

import { createContactPostHandler } from '../../lib/contact-handler.ts'
import { getContactActionTestRuntime } from '../../lib/contact-action-test-runtime.ts'
import type { ContactFormType } from '../../lib/contact-validation.ts'

export type FormActionResult =
  | { status: 'sent' | 'mocked' }
  | {
    status: 'error'
    code: string
    message: string
    httpStatus: number
    fields?: Record<string, string>
  }

function errorResult(
  code: string,
  message: string,
  httpStatus: number,
  fields?: Record<string, string>,
): FormActionResult {
  return {
    status: 'error',
    code,
    message,
    httpStatus,
    ...(fields ? { fields } : {}),
  }
}

const postContact = createContactPostHandler()

const fieldsByForm: Record<ContactFormType, readonly string[]> = {
  contact: ['name', 'business', 'email', 'phone', 'service', 'package', 'budget', 'details', 'consent', 'cf-turnstile-response'],
  'managed-plan': ['name', 'business', 'email', 'phone', 'plan', 'consent', 'cf-turnstile-response'],
}

function toContactPayload(formData: FormData, formType: ContactFormType) {
  const allowedFields = new Set(fieldsByForm[formType])
  const values: Record<string, string> = Object.create(null)

  for (const [key, value] of formData.entries()) {
    if (!allowedFields.has(key) || key in values || typeof value !== 'string') return null
    values[key] = value
  }

  return {
    formType,
    turnstileToken: values['cf-turnstile-response'] ?? '',
    name: values.name ?? '',
    business: values.business ?? '',
    email: values.email ?? '',
    phone: values.phone ?? '',
    consent: values.consent === 'on',
    ...(formType === 'contact'
      ? {
        service: values.service ?? '',
        package: values.package ?? '',
        budget: values.budget ?? '',
        details: values.details ?? '',
      }
      : { plan: values.plan ?? '' }),
  }
}

async function submitEnquiry(formData: FormData, formType: ContactFormType): Promise<FormActionResult> {
  const payload = toContactPayload(formData, formType)
  if (!payload) return errorResult('invalid_request', 'Please check the enquiry details and try again.', 400)

  try {
    const testRuntime = getContactActionTestRuntime()
    const incomingHeaders = testRuntime?.getHeaders ? await testRuntime.getHeaders() : await (await import('next/headers')).headers()
    const requestHeaders = new Headers({
      'content-type': 'application/json',
      origin: incomingHeaders.get('origin') ?? '',
    })
    for (const name of ['cf-connecting-ip', 'x-forwarded-for', 'x-real-ip']) {
      const value = incomingHeaders.get(name)
      if (value !== null) requestHeaders.set(name, value)
    }

    const request = new Request('http://localhost/api/contact', {
      method: 'POST',
      headers: requestHeaders,
      body: JSON.stringify(payload),
    })
    const response = await (testRuntime?.post ?? postContact)(request)
    const result: unknown = await response.json()

    if (response.ok && typeof result === 'object' && result !== null && 'status' in result) {
      if (result.status === 'sent' || result.status === 'mocked') return { status: result.status }
    }

    if (typeof result === 'object' && result !== null && 'error' in result) {
      const error = result.error
      if (typeof error === 'object' && error !== null && 'code' in error && 'message' in error) {
        const code = typeof error.code === 'string' ? error.code : 'internal_error'
        const message = typeof error.message === 'string'
          ? error.message
          : 'Your enquiry could not be processed. Please try again.'
        const fields = 'fields' in error && typeof error.fields === 'object' && error.fields !== null
          ? Object.fromEntries(Object.entries(error.fields).filter((entry): entry is [string, string] => typeof entry[1] === 'string'))
          : undefined
        return errorResult(code, message, response.status, fields)
      }
    }

    return errorResult('internal_error', 'Your enquiry could not be processed. Please try again.', response.status || 500)
  } catch (error) {
    console.error('Contact Server Action could not invoke the contact handler.', error instanceof Error ? error.name : 'UnknownError')
    return errorResult('internal_error', 'Your enquiry could not be processed. Please try again later.', 500)
  }
}

export async function submitContactEnquiry(formData: FormData): Promise<FormActionResult> {
  return submitEnquiry(formData, 'contact')
}

export async function submitExpressEnquiry(formData: FormData): Promise<FormActionResult> {
  return submitEnquiry(formData, 'managed-plan')
}
