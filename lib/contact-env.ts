import { getSiteUrl } from './env.ts'
import { isValidEmailAddress } from './contact-validation.ts'

export type EmailMode = 'disabled' | 'test' | 'live'

export type LiveContactConfig = {
  resendApiKey: string
  contactEmail: string
  resendFromEmail: string
  turnstileSecretKey: string
  turnstileSiteKey: string
  upstashRestUrl: string
  upstashRestToken: string
}

export class ContactConfigurationError extends Error {
  constructor() {
    super('The enquiry service is not configured.')
    this.name = 'ContactConfigurationError'
  }
}

export function getEmailMode(): EmailMode {
  const mode = process.env.EMAIL_MODE
  return mode === 'test' || mode === 'live' ? mode : 'disabled'
}

function parseOrigin(value: string): string {
  let url: URL
  try {
    url = new URL(value)
  } catch {
    throw new ContactConfigurationError()
  }

  if (
    (url.protocol !== 'https:' && url.protocol !== 'http:')
    || url.username
    || url.password
    || url.pathname !== '/'
    || url.search
    || url.hash
  ) {
    throw new ContactConfigurationError()
  }
  return url.origin
}

export function getAllowedOrigins(): string[] {
  const configuredOrigins = process.env.ALLOWED_ORIGINS?.trim()
  if (!configuredOrigins) {
    try {
      return [new URL(getSiteUrl()).origin]
    } catch {
      throw new ContactConfigurationError()
    }
  }

  const origins = configuredOrigins.split(',').map((origin) => origin.trim())
  if (origins.length === 0 || origins.some((origin) => !origin)) throw new ContactConfigurationError()
  return [...new Set(origins.map(parseOrigin))]
}

export function shouldTrustCloudflareProxy(): boolean {
  const configuredValue = process.env.TRUST_CLOUDFLARE_PROXY
  if (configuredValue === undefined || configuredValue === 'false') return false
  if (configuredValue === 'true') return true
  throw new ContactConfigurationError()
}

function requiredValue(name: string, maximum = 4096): string {
  const value = process.env[name]?.trim()
  if (!value || value.length > maximum || /[\u0000-\u001F\u007F]/.test(value)) {
    throw new ContactConfigurationError()
  }
  return value
}

function isValidFromAddress(value: string) {
  const match = value.match(/^(?:[^<>]+\s+)?<([^<>]+)>$/)
  return isValidEmailAddress(match ? match[1].trim() : value)
}

function validateUpstashUrl(value: string) {
  let url: URL
  try {
    url = new URL(value)
  } catch {
    throw new ContactConfigurationError()
  }

  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw new ContactConfigurationError()
  }
  return url.toString()
}

function validateOpaqueKey(value: string) {
  if (value.length < 8 || /\s/.test(value)) throw new ContactConfigurationError()
  return value
}

export function getLiveContactConfig(): LiveContactConfig {
  const contactEmail = requiredValue('CONTACT_EMAIL', 254)
  const resendFromEmail = requiredValue('RESEND_FROM_EMAIL', 320)
  const turnstileSiteKey = requiredValue('NEXT_PUBLIC_TURNSTILE_SITE_KEY', 256)
  const turnstileSecretKey = requiredValue('TURNSTILE_SECRET_KEY')
  const resendApiKey = requiredValue('RESEND_API_KEY')
  const upstashRestUrl = requiredValue('UPSTASH_REDIS_REST_URL', 2048)
  const upstashRestToken = requiredValue('UPSTASH_REDIS_REST_TOKEN')

  if (
    !isValidEmailAddress(contactEmail)
    || !isValidFromAddress(resendFromEmail)
    || !/^[A-Za-z0-9_-]+$/.test(turnstileSiteKey)
    || !/^[A-Za-z0-9_-]+$/.test(turnstileSecretKey)
  ) {
    throw new ContactConfigurationError()
  }

  return {
    resendApiKey: validateOpaqueKey(resendApiKey),
    contactEmail,
    resendFromEmail,
    turnstileSecretKey: validateOpaqueKey(turnstileSecretKey),
    turnstileSiteKey,
    upstashRestUrl: validateUpstashUrl(upstashRestUrl),
    upstashRestToken: validateOpaqueKey(upstashRestToken),
  }
}
