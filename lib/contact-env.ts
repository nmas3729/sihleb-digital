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
  constructor(readonly failedKeys: string[] = []) {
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
    throw new ContactConfigurationError(['allowedOrigins'])
  }

  if (
    (url.protocol !== 'https:' && url.protocol !== 'http:')
    || url.username
    || url.password
    || url.pathname !== '/'
    || url.search
    || url.hash
  ) {
    throw new ContactConfigurationError(['allowedOrigins'])
  }
  return url.origin
}

export function getAllowedOrigins(): string[] {
  const configuredOrigins = process.env.ALLOWED_ORIGINS?.trim()
  if (!configuredOrigins) {
    try {
      return [new URL(getSiteUrl()).origin]
    } catch {
      throw new ContactConfigurationError(['siteUrl'])
    }
  }

  const origins = configuredOrigins.split(',').map((origin) => origin.trim())
  if (origins.length === 0 || origins.some((origin) => !origin)) {
    throw new ContactConfigurationError(['allowedOrigins'])
  }
  return [...new Set(origins.map(parseOrigin))]
}

export function shouldTrustCloudflareProxy(): boolean {
  const configuredValue = process.env.TRUST_CLOUDFLARE_PROXY
  if (configuredValue === undefined || configuredValue === 'false') return false
  if (configuredValue === 'true') return true
  throw new ContactConfigurationError(['trustCloudflareProxy'])
}

function requiredValue(name: string, configKey: string, failedKeys: string[], maximum = 4096): string {
  const value = process.env[name]?.trim()
  if (!value || value.length > maximum || /[\u0000-\u001F\u007F]/.test(value)) {
    failedKeys.push(configKey)
    return ''
  }
  return value
}

function isValidFromAddress(value: string) {
  const match = value.match(/^(?:[^<>]+\s+)?<([^<>]+)>$/)
  return isValidEmailAddress(match ? match[1].trim() : value)
}

function validateUpstashUrl(value: string, failedKeys: string[]) {
  let url: URL
  try {
    url = new URL(value)
  } catch {
    failedKeys.push('upstashRestUrl')
    return ''
  }

  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    failedKeys.push('upstashRestUrl')
    return ''
  }
  return url.toString()
}

function validateOpaqueKey(value: string, configKey: string, failedKeys: string[]) {
  if (value.length < 8 || /\s/.test(value)) failedKeys.push(configKey)
  return value
}

export function getLiveContactConfig(): LiveContactConfig {
  const failedKeys: string[] = []
  const contactEmail = requiredValue('CONTACT_EMAIL', 'contactEmail', failedKeys, 254)
  const resendFromEmail = requiredValue('RESEND_FROM_EMAIL', 'resendFromEmail', failedKeys, 320)
  const turnstileSiteKey = requiredValue('NEXT_PUBLIC_TURNSTILE_SITE_KEY', 'turnstileSiteKey', failedKeys, 256)
  const turnstileSecretKey = requiredValue('TURNSTILE_SECRET_KEY', 'turnstileSecretKey', failedKeys)
  const resendApiKey = requiredValue('RESEND_API_KEY', 'resendApiKey', failedKeys)
  const upstashRestUrl = requiredValue('UPSTASH_REDIS_REST_URL', 'upstashRestUrl', failedKeys, 2048)
  const upstashRestToken = requiredValue('UPSTASH_REDIS_REST_TOKEN', 'upstashRestToken', failedKeys)

  if (contactEmail && !isValidEmailAddress(contactEmail)) failedKeys.push('contactEmail')
  if (resendFromEmail && !isValidFromAddress(resendFromEmail)) failedKeys.push('resendFromEmail')
  if (turnstileSiteKey && !/^[A-Za-z0-9_-]+$/.test(turnstileSiteKey)) failedKeys.push('turnstileSiteKey')
  if (turnstileSecretKey && !/^[A-Za-z0-9_-]+$/.test(turnstileSecretKey)) failedKeys.push('turnstileSecretKey')

  const validatedResendApiKey = validateOpaqueKey(resendApiKey, 'resendApiKey', failedKeys)
  const validatedTurnstileSecretKey = validateOpaqueKey(turnstileSecretKey, 'turnstileSecretKey', failedKeys)
  const validatedUpstashRestUrl = validateUpstashUrl(upstashRestUrl, failedKeys)
  const validatedUpstashRestToken = validateOpaqueKey(upstashRestToken, 'upstashRestToken', failedKeys)

  if (failedKeys.length > 0) throw new ContactConfigurationError([...new Set(failedKeys)])

  return {
    resendApiKey: validatedResendApiKey,
    contactEmail,
    resendFromEmail,
    turnstileSecretKey: validatedTurnstileSecretKey,
    turnstileSiteKey,
    upstashRestUrl: validatedUpstashRestUrl,
    upstashRestToken: validatedUpstashRestToken,
  }
}
