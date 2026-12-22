import { domainToASCII } from 'node:url'

export type ContactFormType = 'contact' | 'express'

type ContactEnquiry = {
  formType: 'contact'
  name: string
  business: string
  email: string
  phone: string
  service: string
  package: string
  budget: string
  details: string
}

type ExpressEnquiry = {
  formType: 'express'
  name: string
  business: string
  email: string
  phone: string
  payment: string
  layout: string
}

export type Enquiry = ContactEnquiry | ExpressEnquiry

export type ParsedEnquiry = {
  enquiry: Enquiry
  turnstileToken: string
}

export class ContactValidationError extends Error {
  readonly fields: Record<string, string>

  constructor(fields: Record<string, string> = {}) {
    super('Please correct the highlighted fields.')
    this.name = 'ContactValidationError'
    this.fields = Object.keys(fields).length > 0
      ? fields
      : { _form: 'Check the enquiry details and try again.' }
  }
}

const contactServices = [
  'Website design or redesign',
  'Web development',
  'E-commerce website',
  'Hosting, maintenance and business email',
  'SEO and website optimisation',
  'Custom software or web application',
  'SihleB Express',
  'Not sure yet',
]

const packages = ['Essential', 'Launch', 'Growth', 'Signature']
const budgets = ['', 'Under R8,000', 'R8,000–R15,000', 'R15,000–R25,000', 'R25,000+', 'Not sure yet']
const expressPayments = ['R4,200 once-off', 'R450/month · 12-month plan']
const expressLayouts = ['Layout 01 — Editorial', 'Layout 02 — Split feature', 'Layout 03 — Studio grid']
const emailLocalPattern = /^[A-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)*$/i
const emailDomainLabelPattern = /^[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?$/i
const phoneCharactersPattern = /^\+?[\d ().-]+$/
const controlCharacters = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u0080-\u009F]/

function asRecord(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new ContactValidationError({ _form: 'The enquiry details are malformed. Please review them and try again.' })
  }
  return value as Record<string, unknown>
}

function addFieldError(errors: Record<string, string>, key: string, message: string) {
  if (!errors[key]) errors[key] = message
}

function assertAllowedKeys(record: Record<string, unknown>, allowed: string[], errors: Record<string, string>) {
  if (Object.keys(record).some((key) => !allowed.includes(key))) {
    addFieldError(errors, '_form', 'The enquiry contains unsupported fields. Please refresh the page and try again.')
  }
}

function textField(
  record: Record<string, unknown>,
  key: string,
  maximum: number,
  errors: Record<string, string>,
  options: { required?: boolean; minimum?: number; allowLineBreaks?: boolean; requiredMessage?: string } = {},
) {
  const value = record[key]
  const { required = false, minimum = 0, allowLineBreaks = false, requiredMessage = 'This field is required.' } = options
  if (value === undefined && !required) return ''
  if (typeof value !== 'string') {
    addFieldError(errors, key, requiredMessage)
    return ''
  }

  const invalidCharacters = allowLineBreaks
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u0080-\u009F]/
    : /[\u0000-\u001F\u007F\u0080-\u009F]/
  if (invalidCharacters.test(value)) {
    addFieldError(errors, key, 'Remove unsupported control characters.')
    return value.trim()
  }

  const trimmed = value.trim()
  if (required && !trimmed) {
    addFieldError(errors, key, requiredMessage)
  } else if (minimum > 0 && trimmed.length > 0 && trimmed.length < minimum) {
    addFieldError(errors, key, `Enter at least ${minimum} characters.`)
  } else if (trimmed.length > maximum) {
    addFieldError(errors, key, `Use no more than ${maximum} characters.`)
  }

  return trimmed
}

function choiceField(record: Record<string, unknown>, key: string, choices: string[], errors: Record<string, string>, required = false) {
  const value = textField(record, key, 120, errors, {
    required,
    requiredMessage: 'Choose an option to continue.',
  })
  if (!(required && !value) && !choices.includes(value)) {
    addFieldError(errors, key, 'Choose one of the available options.')
  }
  return value
}

function isValidPhoneNumber(value: string) {
  if (value.length > 40 || !phoneCharactersPattern.test(value)) return false
  let parenthesisDepth = 0
  for (const character of value) {
    if (character === '(') {
      if (parenthesisDepth !== 0) return false
      parenthesisDepth = 1
    } else if (character === ')') {
      if (parenthesisDepth !== 1) return false
      parenthesisDepth = 0
    }
  }
  if (parenthesisDepth !== 0) return false
  for (const match of value.matchAll(/\(([^()]*)\)/g)) {
    if (!/\d/.test(match[1])) return false
  }
  if ((value.match(/\+/g)?.length ?? 0) > 1 || (value.includes('+') && !value.startsWith('+'))) return false

  const digitCount = value.replace(/\D/g, '').length
  return digitCount >= 7 && digitCount <= 15
}

function validateSharedFields(record: Record<string, unknown>, errors: Record<string, string>, phoneRequired: boolean) {
  const name = textField(record, 'name', 100, errors, {
    required: true,
    minimum: 2,
    requiredMessage: 'Enter your full name.',
  })
  const business = textField(record, 'business', 120, errors, {
    required: phoneRequired,
    requiredMessage: 'Enter your business name.',
  })
  const email = textField(record, 'email', 254, errors, {
    required: true,
    requiredMessage: 'Enter your email address.',
  })
  const phone = textField(record, 'phone', 40, errors, {
    required: phoneRequired,
    requiredMessage: 'Enter your WhatsApp number.',
  })

  if (email && !isValidEmailAddress(email)) {
    addFieldError(errors, 'email', 'Enter a valid email address.')
  }
  if (phone && !isValidPhoneNumber(phone)) {
    addFieldError(errors, 'phone', 'Enter a valid telephone number with 7 to 15 digits.')
  }
  if (record.consent !== true) {
    addFieldError(errors, 'consent', 'Agree to send these enquiry details to SihleB by email.')
  }

  return { name, business, email, phone }
}

export function isValidEmailAddress(value: string) {
  const normalized = value.trim()
  if (!normalized || normalized.length > 254 || controlCharacters.test(value)) return false

  const atIndex = normalized.indexOf('@')
  if (atIndex <= 0 || atIndex !== normalized.lastIndexOf('@')) return false

  const localPart = normalized.slice(0, atIndex)
  const rawDomain = normalized.slice(atIndex + 1)
  if (localPart.length > 64 || !emailLocalPattern.test(localPart)) return false

  const domain = domainToASCII(rawDomain)
  if (!domain || domain.length > 253) return false
  const labels = domain.split('.')
  if (labels.length < 2 || labels.some((label) => label.length > 63 || !emailDomainLabelPattern.test(label))) return false

  const topLevelLabel = labels[labels.length - 1]
  return topLevelLabel.length >= 2 && /[A-Z]/i.test(topLevelLabel)
}

export function parseEnquiry(value: unknown): ParsedEnquiry {
  const record = asRecord(value)
  const errors: Record<string, string> = {}
  const formType = record.formType
  const turnstileToken = textField(record, 'turnstileToken', 4096, errors, {
    required: true,
    requiredMessage: 'Complete the security check and try again.',
  })
  if (formType !== 'contact' && formType !== 'express') {
    addFieldError(errors, '_form', 'Choose a valid enquiry form and try again.')
  }
  const shared = validateSharedFields(record, errors, formType === 'express')

  if (formType === 'contact') {
    assertAllowedKeys(record, [
      'formType',
      'turnstileToken',
      'name',
      'business',
      'email',
      'phone',
      'service',
      'package',
      'budget',
      'details',
      'consent',
    ], errors)
    const service = choiceField(record, 'service', contactServices, errors, true)
    const packageName = choiceField(record, 'package', ['', ...packages], errors)
    const budget = choiceField(record, 'budget', budgets, errors)
    const details = textField(record, 'details', 2000, errors, { allowLineBreaks: true })

    if (Object.keys(errors).length > 0) throw new ContactValidationError(errors)

    return {
      enquiry: { formType, ...shared, service, package: packageName, budget, details },
      turnstileToken,
    }
  }

  if (formType === 'express') {
    assertAllowedKeys(record, [
      'formType',
      'turnstileToken',
      'name',
      'business',
      'email',
      'phone',
      'payment',
      'layout',
      'ready',
      'consent',
    ], errors)
    const payment = choiceField(record, 'payment', expressPayments, errors, true)
    const layout = choiceField(record, 'layout', expressLayouts, errors, true)
    if (record.ready !== true) {
      addFieldError(errors, 'ready', 'Confirm your final text, logo, and contact details are ready.')
    }

    if (Object.keys(errors).length > 0) throw new ContactValidationError(errors)

    return {
      enquiry: { formType, ...shared, payment, layout },
      turnstileToken,
    }
  }

  throw new ContactValidationError(errors)
}
