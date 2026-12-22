export const DEFAULT_SITE_URL = 'https://sihleb.co.za'

export function getSiteUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim()
  if (!configuredUrl) return DEFAULT_SITE_URL

  const url = new URL(configuredUrl)
  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('SITE_URL and NEXT_PUBLIC_SITE_URL must use HTTP or HTTPS.')
  }

  return url.origin
}

export function getSiteHostname(): string {
  return new URL(getSiteUrl()).hostname.toLowerCase()
}

export const SITE_URL = getSiteUrl()
