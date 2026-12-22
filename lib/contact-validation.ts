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
  constructor() {
    super('Check the required fields and try again.')
    this.name = 'ContactValidationError'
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
const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z]{2,63}$/i
const phonePattern = /^[+()\d][+()\d .-]{5,39}$/
const controlCharacters = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/

function asRecord(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new ContactValidationError()
  return value as Record<string, unknown>
}

function assertAllowedKeys(record: Record<string, unknown>, allowed: string[]) {
  if (Object.keys(record).some((key) => !allowed.includes(key))) throw new ContactValidationError()
}

function textField(record: Record<string, unknown>, key: string, maximum: number, required = false, allowLineBreaks = false) {
  const value = record[key]
  if (typeof value !== 'string') throw new ContactValidationError()
  const trimmed = value.trim()
  if ((required && !trimmed) || trimmed.length > maximum) throw new ContactValidationError()

  const invalidCharacters = allowLineBreaks
    ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/
    : /[\u0000-\u001F\u007F]/
  if (invalidCharacters.test(trimmed)) throw new ContactValidationError()
  return trimmed
}

function choiceField(record: Record<string, unknown>, key: string, choices: string[], required = false) {
  const value = textField(record, key, 120, required)
  if (!choices.includes(value)) throw new ContactValidationError()
  return value
}

function validateSharedFields(record: Record<string, unknown>) {
  const name = textField(record, 'name', 100, true)
  const business = textField(record, 'business', 120)
  const email = textField(record, 'email', 254, true)
  const phone = textField(record, 'phone', 40)

  if (!emailPattern.test(email) || (phone !== '' && !phonePattern.test(phone))) {
    throw new ContactValidationError()
  }
  if (record.consent !== true) throw new ContactValidationError()

  return { name, business, email, phone }
}

export function isValidEmailAddress(value: string) {
  return value.length <= 254 && !controlCharacters.test(value) && emailPattern.test(value)
}

export function parseEnquiry(value: unknown): ParsedEnquiry {
  const record = asRecord(value)
  const formType = record.formType
  const turnstileToken = textField(record, 'turnstileToken', 4096, true)
  const shared = validateSharedFields(record)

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
    ])
    const service = choiceField(record, 'service', contactServices, true)
    const packageName = choiceField(record, 'package', ['', ...packages])
    const budget = choiceField(record, 'budget', budgets)
    const details = textField(record, 'details', 2000, false, true)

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
    ])
    const payment = choiceField(record, 'payment', expressPayments, true)
    const layout = choiceField(record, 'layout', expressLayouts, true)
    if (!shared.business || !shared.phone || record.ready !== true) throw new ContactValidationError()

    return {
      enquiry: { formType, ...shared, payment, layout },
      turnstileToken,
    }
  }

  throw new ContactValidationError()
}
