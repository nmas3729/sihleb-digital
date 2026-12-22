import { lookup } from 'node:dns/promises'
import { performance } from 'node:perf_hooks'
import { BlockList, isIP } from 'node:net'
import type { LookupFunction } from 'node:net'
import { Agent as HttpAgent, request as httpRequest } from 'node:http'
import type { IncomingMessage, RequestOptions } from 'node:http'
import { Agent as HttpsAgent, request as httpsRequest } from 'node:https'
import { load } from 'cheerio'
import type {
  WebsiteAuditCategory,
  WebsiteAuditCheck,
  WebsiteAuditErrorCode,
  WebsiteAuditPriority,
  WebsiteAuditResult,
} from './website-audit-types'

export const MAX_URL_LENGTH = 2048
export const MAX_RESPONSE_BYTES = 2 * 1024 * 1024
export const MAX_REDIRECTS = 3
export const SCAN_TIMEOUT_MS = 10_000

const ipv4BlockedRanges = new BlockList()
for (const [subnet, prefix] of [
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.0.0.0', 24],
  ['192.0.2.0', 24],
  ['192.88.99.0', 24],
  ['192.168.0.0', 16],
  ['192.175.48.0', 24],
  ['198.18.0.0', 15],
  ['198.51.100.0', 24],
  ['203.0.113.0', 24],
  ['224.0.0.0', 4],
  ['240.0.0.0', 4],
] as const) {
  ipv4BlockedRanges.addSubnet(subnet, prefix, 'ipv4')
}

const ipv6GlobalUnicast = new BlockList()
ipv6GlobalUnicast.addSubnet('2000::', 3, 'ipv6')

const ipv6BlockedRanges = new BlockList()
for (const [subnet, prefix] of [
  // Special-purpose allocations within global unicast are excluded conservatively.
  ['2001::', 23],
  ['2001:db8::', 32],
  ['2002::', 16],
  ['3fff::', 20],
] as const) {
  ipv6BlockedRanges.addSubnet(subnet, prefix, 'ipv6')
}

const reservedHostSuffixes = ['.localhost', '.local', '.internal', '.home.arpa', '.test', '.invalid', '.example']
const redirectStatuses = new Set([301, 302, 303, 307, 308])
const acceptedContentTypes = new Set(['text/html', 'application/xhtml+xml'])

export type WebsiteAuditErrorStatus = 400 | 403 | 413 | 415 | 422 | 429 | 500 | 502 | 504

export class WebsiteAuditError extends Error {
  readonly code: WebsiteAuditErrorCode
  readonly status: WebsiteAuditErrorStatus
  readonly retryAfterSeconds?: number

  constructor(
    code: WebsiteAuditErrorCode,
    status: WebsiteAuditErrorStatus,
    message: string,
    retryAfterSeconds?: number,
  ) {
    super(message)
    this.name = 'WebsiteAuditError'
    this.code = code
    this.status = status
    this.retryAfterSeconds = retryAfterSeconds
  }
}

type ResolvedAddress = { address: string; family: number }

type RawHttpResponse = {
  statusCode: number
  location?: string
  contentType?: string
  contentEncoding?: string
  body: Buffer
}

export type FetchDependencies = {
  resolveHost: (hostname: string) => Promise<ResolvedAddress[]>
  requestPage: (url: URL, address: ResolvedAddress, signal: AbortSignal) => Promise<RawHttpResponse>
}

function invalidRequest(message: string) {
  return new WebsiteAuditError('invalid_request', 400, message)
}

function unsafeDestination() {
  return new WebsiteAuditError(
    'unsafe_destination',
    422,
    'This address points to a restricted or non-public destination and cannot be checked.',
  )
}

function timedOut() {
  return new WebsiteAuditError('timeout', 504, 'The website check took too long. Please try again.')
}

function unavailable() {
  return new WebsiteAuditError(
    'site_unavailable',
    502,
    'We could not retrieve a public HTML page from this website. Check the address and try again.',
  )
}

function hostNameFromUrl(url: URL) {
  return url.hostname.replace(/^\[|\]$/g, '').toLowerCase()
}

export function isPublicAddress(address: string) {
  const family = isIP(address)
  if (family === 4) return !ipv4BlockedRanges.check(address, 'ipv4')
  if (family === 6) return ipv6GlobalUnicast.check(address, 'ipv6') && !ipv6BlockedRanges.check(address, 'ipv6')
  return false
}

export function normalizeAuditUrl(input: string) {
  const raw = input.trim()
  if (!raw || raw.length > MAX_URL_LENGTH || /[\u0000-\u001f\u007f]/.test(raw)) {
    throw invalidRequest('Enter a valid public website address.')
  }

  let candidate = raw
  if (!/^[a-z][a-z\d+.-]*:\/\//i.test(candidate)) candidate = `https://${candidate}`

  let url: URL
  try {
    url = new URL(candidate)
  } catch {
    throw invalidRequest('Enter a valid public website address.')
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw invalidRequest('Only HTTP and HTTPS website addresses can be checked.')
  }
  if (url.username || url.password) {
    throw invalidRequest('Website addresses must not include a username or password.')
  }

  const defaultPort = url.protocol === 'https:' ? 443 : 80
  if (url.port && Number(url.port) !== defaultPort) {
    throw unsafeDestination()
  }

  const hostname = hostNameFromUrl(url)
  if (!hostname || hostname.includes('%') || hostname === 'localhost' || reservedHostSuffixes.some((suffix) => hostname.endsWith(suffix))) {
    throw unsafeDestination()
  }

  if (isIP(hostname) && !isPublicAddress(hostname)) throw unsafeDestination()
  if (isIP(hostname) === 0 && hostname.endsWith('.')) url.hostname = hostname.slice(0, -1)

  url.search = ''
  url.hash = ''
  return url
}

function abortable<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
  if (signal.aborted) return Promise.reject(timedOut())

  return new Promise((resolve, reject) => {
    const onAbort = () => {
      signal.removeEventListener('abort', onAbort)
      reject(timedOut())
    }
    signal.addEventListener('abort', onAbort, { once: true })
    promise.then(
      (value) => {
        signal.removeEventListener('abort', onAbort)
        resolve(value)
      },
      (error: unknown) => {
        signal.removeEventListener('abort', onAbort)
        reject(error)
      },
    )
  })
}

async function resolveHost(hostname: string) {
  return lookup(hostname, { all: true, verbatim: true })
}

async function resolvePublicAddress(
  url: URL,
  signal: AbortSignal,
  resolver: FetchDependencies['resolveHost'],
) {
  const hostname = hostNameFromUrl(url)
  const literalFamily = isIP(hostname)
  let addresses: ResolvedAddress[]

  if (literalFamily) {
    addresses = [{ address: hostname, family: literalFamily }]
  } else {
    try {
      addresses = await abortable(resolver(hostname), signal)
    } catch (error) {
      if (error instanceof WebsiteAuditError) throw error
      if (signal.aborted) throw timedOut()
      throw unavailable()
    }
  }

  if (addresses.length === 0 || addresses.length > 64
    || addresses.some(({ address, family }) => isIP(address) !== family || !isPublicAddress(address))) {
    throw unsafeDestination()
  }

  return addresses[0]
}

function createPinnedLookup(expectedHostname: string, address: ResolvedAddress): LookupFunction {
  return (hostname, options, callback) => {
    if (hostname.toLowerCase() !== expectedHostname.toLowerCase()) {
      callback(Object.assign(new Error('Unexpected DNS lookup.'), { code: 'EAI_FAIL' }), '', 0)
      return
    }

    // Pin the socket lookup to the public address already validated for this request.
    if (options.all) callback(null, [{ address: address.address, family: address.family }])
    else callback(null, address.address, address.family)
  }
}

function readHtmlResponse(response: IncomingMessage): Promise<RawHttpResponse> {
  return new Promise((resolve, reject) => {
    let settled = false
    const finish = (callback: () => void) => {
      if (settled) return
      settled = true
      callback()
    }
    const rejectAuditError = (error: WebsiteAuditError) => finish(() => {
      response.destroy()
      reject(error)
    })
    const statusCode = response.statusCode ?? 0
    const location = typeof response.headers.location === 'string' ? response.headers.location : undefined
    const contentType = response.headers['content-type']
    const contentEncoding = response.headers['content-encoding']

    if (redirectStatuses.has(statusCode)) {
      finish(() => {
        response.destroy()
        resolve({ statusCode, location, body: Buffer.alloc(0) })
      })
      return
    }
    if (statusCode < 200 || statusCode >= 300) {
      rejectAuditError(unavailable())
      return
    }

    const mediaType = typeof contentType === 'string' ? contentType.split(';', 1)[0].trim().toLowerCase() : ''
    if (!acceptedContentTypes.has(mediaType)
      || (typeof contentEncoding === 'string' && contentEncoding.toLowerCase() !== 'identity')) {
      rejectAuditError(new WebsiteAuditError(
        'unsupported_content',
        415,
        'This website did not return an uncompressed HTML page that the checker can inspect.',
      ))
      return
    }

    const contentLength = Number(response.headers['content-length'])
    if (Number.isFinite(contentLength) && contentLength > MAX_RESPONSE_BYTES) {
      rejectAuditError(new WebsiteAuditError(
        'response_too_large',
        413,
        'The page is larger than the checker can safely inspect.',
      ))
      return
    }

    const chunks: Buffer[] = []
    let totalBytes = 0
    response.on('data', (chunk: Buffer | string) => {
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
      totalBytes += buffer.byteLength
      if (totalBytes > MAX_RESPONSE_BYTES) {
        rejectAuditError(new WebsiteAuditError(
          'response_too_large',
          413,
          'The page is larger than the checker can safely inspect.',
        ))
        return
      }
      chunks.push(buffer)
    })
    response.on('error', () => finish(() => reject(unavailable())))
    response.on('end', () => finish(() => resolve({
      statusCode,
      contentType: mediaType,
      contentEncoding,
      body: Buffer.concat(chunks, totalBytes),
    })))
  })
}

function requestPage(url: URL, address: ResolvedAddress, signal: AbortSignal) {
  const hostname = hostNameFromUrl(url)
  const lookupPinned = createPinnedLookup(hostname, address)
  const secure = url.protocol === 'https:'
  const agent = secure
    ? new HttpsAgent({ keepAlive: false, lookup: lookupPinned })
    : new HttpAgent({ keepAlive: false, lookup: lookupPinned })
  const path = `${url.pathname || '/'}${url.search}`
  const options: RequestOptions = {
    hostname,
    port: url.port ? Number(url.port) : undefined,
    path,
    method: 'GET',
    signal,
    agent,
    maxHeaderSize: 16 * 1024,
    headers: {
      Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.1',
      'Accept-Encoding': 'identity',
      'User-Agent': 'Mozilla/5.0 (compatible; SihleBWebsiteCheck/1.0; +https://sihleb.co.za/website-check)',
    },
  }

  return new Promise<RawHttpResponse>((resolve, reject) => {
    const onResponse = (response: IncomingMessage) => {
      void readHtmlResponse(response).then(resolve, reject)
    }
    const onError = (error: Error) => {
      if (signal.aborted) reject(timedOut())
      else if (error instanceof WebsiteAuditError) reject(error)
      else reject(unavailable())
    }

    const outgoing = secure
      ? httpsRequest({ ...options, servername: isIP(hostname) ? undefined : hostname }, onResponse)
      : httpRequest(options, onResponse)
    outgoing.once('error', onError)
    outgoing.end()
  }).finally(() => agent.destroy())
}

const defaultDependencies: FetchDependencies = { resolveHost, requestPage }

export async function fetchPublicHtml(
  rawUrl: string,
  signal: AbortSignal,
  dependencies: FetchDependencies = defaultDependencies,
) {
  let currentUrl = normalizeAuditUrl(rawUrl)
  let redirectsFollowed = 0

  while (true) {
    if (signal.aborted) throw timedOut()
    const address = await resolvePublicAddress(currentUrl, signal, dependencies.resolveHost)
    const response = await dependencies.requestPage(currentUrl, address, signal)

    if (redirectStatuses.has(response.statusCode)) {
      if (!response.location) throw unavailable()
      if (redirectsFollowed >= MAX_REDIRECTS) {
        throw new WebsiteAuditError('redirect_limit', 422, 'This website redirects too many times to be checked safely.')
      }
      let redirectUrl: URL
      try {
        redirectUrl = new URL(response.location, currentUrl)
      } catch {
        throw unavailable()
      }
      currentUrl = normalizeAuditUrl(redirectUrl.href)
      redirectsFollowed += 1
      continue
    }

    if (response.body.byteLength > MAX_RESPONSE_BYTES) {
      throw new WebsiteAuditError('response_too_large', 413, 'The page is larger than the checker can safely inspect.')
    }

    const mediaType = response.contentType?.split(';', 1)[0].trim().toLowerCase()
    if (!acceptedContentTypes.has(mediaType ?? '')
      || (response.contentEncoding && response.contentEncoding.toLowerCase() !== 'identity')) {
      throw new WebsiteAuditError(
        'unsupported_content',
        415,
        'This website did not return an uncompressed HTML page that the checker can inspect.',
      )
    }
    if (response.statusCode < 200 || response.statusCode >= 300) throw unavailable()

    return { html: response.body.toString('utf8'), finalUrl: currentUrl.href }
  }
}

function makeCheck(
  name: string,
  maxPoints: number,
  passed: boolean,
  explanation: string,
  recommendation: string,
  impactRank: number,
  statusOverride?: WebsiteAuditCheck['status'],
) {
  const status = statusOverride ?? (passed ? 'passed' : 'failed')
  const isPassing = status === 'passed'
  return {
    check: {
      name,
      maxPoints,
      awardedPoints: isPassing ? maxPoints : 0,
      passed: isPassing,
      status,
      explanation,
      recommendation,
    } satisfies WebsiteAuditCheck,
    impactRank,
  }
}

export function gradeForScore(score: number) {
  if (score >= 80) return 'Strong' as const
  if (score >= 50) return 'Needs Attention' as const
  return 'Critical' as const
}

export function calculateWebsiteAuditScore(
  categoryDefinitions: Array<{ name: string; items: Array<{ check: WebsiteAuditCheck }> }>,
) {
  const categories: WebsiteAuditCategory[] = categoryDefinitions.map(({ name, items }) => {
    const checks = items.map(({ check }) => ({
      ...check,
      awardedPoints: check.status === 'passed' ? check.maxPoints : 0,
      passed: check.status === 'passed',
    }))
    const applicableChecks = checks.filter((check) => check.status === 'passed' || check.status === 'failed')
    return {
      name,
      maxPoints: applicableChecks.reduce((total, check) => total + check.maxPoints, 0),
      awardedPoints: applicableChecks.reduce((total, check) => total + check.awardedPoints, 0),
      checks,
    }
  })
  const availablePoints = categories.reduce((total, category) => total + category.maxPoints, 0)
  const awardedPoints = categories.reduce((total, category) => total + category.awardedPoints, 0)
  const score = availablePoints === 0 ? null : Math.round((awardedPoints / availablePoints) * 100)

  return {
    categories,
    score,
    grade: score === null ? null : gradeForScore(score),
  }
}

export function createWebsiteAuditResult({
  url,
  finalUrl,
  html,
  responseTimeMs,
}: {
  url: string
  finalUrl: string
  html: string
  responseTimeMs: number
}): WebsiteAuditResult {
  const $ = load(html)
  const title = $('title').first().text().trim()
  const description = $('meta[name="description"]').first().attr('content')?.trim() ?? ''
  const viewport = $('meta[name="viewport"]').first().attr('content')?.toLowerCase() ?? ''
  const h1Count = $('h1').filter((_, element) => $(element).text().trim().length > 0).length
  const hasOpenGraphTitle = $('meta[property="og:title"]').toArray().some((element) => Boolean($(element).attr('content')?.trim()))
  const hasOpenGraphDescription = $('meta[property="og:description"]').toArray().some((element) => Boolean($(element).attr('content')?.trim()))

  let hasValidJsonLd = false
  $('script[type="application/ld+json"]').each((_, element) => {
    try {
      const value: unknown = JSON.parse($(element).text().trim())
      if (value !== null && typeof value === 'object') hasValidJsonLd = true
    } catch {
      return
    }
  })

  const hasWhatsAppLink = $('a[href]').toArray().some((element) => {
    try {
      const hostname = new URL($(element).attr('href') ?? '', finalUrl).hostname.toLowerCase()
      return hostname === 'wa.me' || hostname === 'api.whatsapp.com'
    } catch {
      return false
    }
  })
  const hasTelephoneLink = $('a[href^="tel:" i]').toArray().some((element) => {
    const number = $(element).attr('href')?.slice(4).trim()
    return Boolean(number)
  })
  const hasContactRoute = $('form').length > 0 || $('a[href^="mailto:" i]').length > 0
  const firstMainSection = $('main').first().children().first()
  const canAssessHeroCta = firstMainSection.length > 0
  const hasHeroCta = firstMainSection.find('a[href], button:not([disabled])').toArray().some((element) => {
    if ($(element).attr('aria-hidden') === 'true' || $(element).attr('hidden') !== undefined) return false
    if (/display\s*:\s*none|visibility\s*:\s*hidden/i.test($(element).attr('style') ?? '')) return false
    const label = `${$(element).attr('aria-label') ?? ''} ${$(element).text()}`.trim()
    return /\b(start|get|check|contact|enquir|book|call|chat|talk|request|quote|learn|view|shop|buy|discover|explore|find|download|send|email|discuss|order)\b/i.test(label)
  })
  const hasPrivacyOrTermsLink = $('a[href]').toArray().some((element) => {
    const href = $(element).attr('href')?.toLowerCase() ?? ''
    const label = $(element).text().trim().toLowerCase()
    return /privacy|terms/.test(href) || /privacy policy|terms of (service|use)/.test(label)
  })
  const images = $('img').toArray()
  const relevantImages = images.filter((element) => {
    const alt = $(element).attr('alt')
    const decorative = alt === '' || $(element).attr('aria-hidden') === 'true'
      || ['presentation', 'none'].includes(($(element).attr('role') ?? '').toLowerCase())
    return !decorative
  })
  const imagesWithAlt = relevantImages.filter((element) => Boolean($(element).attr('alt')?.trim())).length
  const altCoveragePasses = relevantImages.length === 0 || imagesWithAlt / relevantImages.length > 0.7

  const checks = [
    makeCheck('HTTPS enabled', 10, new URL(finalUrl).protocol === 'https:',
      'HTTPS protects information exchanged with the website and helps visitors verify the connection.',
      'Configure a valid TLS certificate and redirect HTTP pages to HTTPS.', 3),
    makeCheck('Mobile viewport', 8, /(?:^|,)\s*width\s*=\s*device-width/i.test(viewport) && /initial-scale\s*=\s*1(?:\.0)?/i.test(viewport),
      'A device-width viewport helps the page use the available screen width on phones and tablets.',
      'Add a viewport meta tag using device-width and an initial scale of 1.', 5),
    makeCheck('Response speed', 7, responseTimeMs < 2500,
      `The HTML response took ${responseTimeMs} ms to retrieve, including DNS lookup and redirects.`,
      'Review server response time, page delivery and hosting configuration.', 4),
    makeCheck('Page title', 8, title.length >= 15 && title.length <= 65,
      title ? `The page title contains ${title.length} characters; the check looks for 15–65.` : 'No non-empty page title was found in the returned HTML.',
      'Add a clear, distinctive title that describes this page in search results.', 7),
    makeCheck('Meta description', 8, description.length >= 50 && description.length <= 160,
      description ? `The meta description contains ${description.length} characters; the check looks for 50–160.` : 'No non-empty meta description was found in the returned HTML.',
      'Write a useful page summary between 50 and 160 characters.', 8),
    makeCheck('H1 structure', 6, h1Count === 1,
      `The returned HTML contains ${h1Count} non-empty H1 headings; this check looks for exactly one.`,
      'Use one clear main heading and structure supporting content with lower-level headings.', 9),
    makeCheck('OpenGraph metadata', 4, hasOpenGraphTitle && hasOpenGraphDescription,
      hasOpenGraphTitle && hasOpenGraphDescription
        ? 'Both og:title and og:description were found.'
        : 'Both a non-empty og:title and og:description were not found in the returned HTML.',
      'Add OpenGraph title and description metadata for more informative link previews.', 12),
    makeCheck('Structured data', 4, hasValidJsonLd,
      hasValidJsonLd
        ? 'At least one JSON-LD block contains parseable JSON. This check does not validate its Schema.org types or fields.'
        : 'No JSON-LD block with parseable JSON was found. This check does not assess whether a schema is required.',
      'Add appropriate JSON-LD only when it accurately describes the page, then validate its schema separately.', 13),
    makeCheck('WhatsApp link', 10, hasWhatsAppLink,
      hasWhatsAppLink
        ? 'A clickable link to wa.me or api.whatsapp.com was found in the returned HTML.'
        : 'No clickable wa.me or api.whatsapp.com link was found in the returned HTML. JavaScript-only links are not evaluated.',
      'Add a clearly labelled WhatsApp link if it is an appropriate contact option for the business.', 1),
    makeCheck('Telephone link', 8, hasTelephoneLink,
      hasTelephoneLink
        ? 'A clickable tel: link was found. This check does not assess whether the number is current.'
        : 'No clickable tel: link was found. A telephone number displayed as plain text does not count.',
      'Use a tel: link for a verified business telephone number if phone contact is offered.', 2),
    makeCheck('Contact route', 7, hasContactRoute,
      hasContactRoute
        ? 'A form or mailto link is present in the returned HTML. This does not confirm that a form sends or stores enquiries.'
        : 'No HTML form or mailto link was found. JavaScript-only contact flows are not evaluated.',
      'Provide a clear enquiry route and verify its delivery behavior separately.', 0),
    makeCheck('Hero call to action', 5, hasHeroCta,
      hasHeroCta
        ? 'A labelled action link or button was found in the first main-content section.'
        : canAssessHeroCta
          ? 'No clearly labelled action link or button was found in the first main-content section of the returned HTML.'
          : 'The returned HTML does not have a first main-content section that this check can assess.',
      'Add a visible, descriptive next step near the start of the page.', 6,
      canAssessHeroCta ? undefined : 'not_assessed'),
    makeCheck('Privacy or terms link', 8, hasPrivacyOrTermsLink,
      hasPrivacyOrTermsLink
        ? 'A link that appears to lead to a privacy policy or terms page was found. This does not establish POPIA compliance.'
        : 'No privacy-policy or terms link was detected in the returned HTML.',
      'Provide an accessible link to current privacy information and applicable terms; the link alone does not establish compliance.', 10),
    makeCheck('Image alt coverage', 7, altCoveragePasses,
      relevantImages.length === 0
        ? 'No informative images were found in the returned HTML; decorative images do not need non-empty alt text.'
        : `${imagesWithAlt} of ${relevantImages.length} informative images in the returned HTML have non-empty alt text; this check looks for more than 70%.`,
      'Add concise, useful alt text to informative images and use empty alt text for decorative images.', 11,
      relevantImages.length === 0 ? 'not_applicable' : undefined),
  ]

  const categoryDefinitions: { name: string; items: typeof checks }[] = [
    { name: 'Technical & Mobile', items: checks.slice(0, 3) },
    { name: 'SEO & Answer-Readiness', items: checks.slice(3, 8) },
    { name: 'Conversion & Contact Signals', items: checks.slice(8, 12) },
    { name: 'Trust & Compliance', items: checks.slice(12, 14) },
  ]

  const { categories, score, grade } = calculateWebsiteAuditScore(categoryDefinitions)
  const topPriorities: WebsiteAuditPriority[] = checks
    .filter(({ check }) => check.status === 'failed')
    .sort((a, b) => b.check.maxPoints - a.check.maxPoints || a.impactRank - b.impactRank)
    .slice(0, 3)
    .map(({ check }) => ({
      name: check.name,
      maxPoints: check.maxPoints,
      explanation: check.explanation,
      recommendation: check.recommendation,
    }))

  return {
    url,
    finalUrl,
    checkedAt: new Date().toISOString(),
    score,
    grade,
    responseTimeMs,
    categories,
    topPriorities,
  }
}

export async function auditWebsite(url: string, signal: AbortSignal = AbortSignal.timeout(SCAN_TIMEOUT_MS)) {
  const normalizedUrl = normalizeAuditUrl(url)
  const fetchStartedAt = performance.now()

  try {
    const { html, finalUrl } = await fetchPublicHtml(normalizedUrl.href, signal)
    const responseTimeMs = Math.max(0, Math.round(performance.now() - fetchStartedAt))
    return createWebsiteAuditResult({ url: normalizedUrl.href, finalUrl, html, responseTimeMs })
  } catch (error) {
    if (error instanceof WebsiteAuditError) throw error
    if (signal.aborted) throw timedOut()
    throw unavailable()
  }
}
