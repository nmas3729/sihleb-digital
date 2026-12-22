import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  createWebsiteAuditResult,
  fetchPublicHtml,
  isPublicAddress,
  MAX_REDIRECTS,
  MAX_RESPONSE_BYTES,
  normalizeAuditUrl,
  WebsiteAuditError,
} from './website-audit.ts'

const validHtml = `
  <!doctype html>
  <html>
    <head>
      <title>Website design for South African businesses</title>
      <meta name="description" content="Thoughtful website design and development for South African small businesses and growing teams.">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <meta property="og:title" content="Website design">
      <meta property="og:description" content="Website design and development">
      <script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization"}</script>
    </head>
    <body>
      <main><section><h1>Website design for your business</h1><a href="/contact">Get in touch</a></section></main>
      <a href="https://wa.me/123456789">WhatsApp</a>
      <a href="tel:+15555550100">Call</a>
      <form action="/contact"></form>
      <a href="/privacy-policy">Privacy Policy</a>
      <img src="/image.jpg" alt="Business team">
    </body>
  </html>
`

function audit(html = validHtml, options = {}) {
  return createWebsiteAuditResult({
    url: 'https://audit-target.co.za/',
    finalUrl: options.finalUrl ?? 'https://audit-target.co.za/',
    html,
    responseTimeMs: options.responseTimeMs ?? 120,
  })
}

test('normalizes missing schemes and removes query strings and fragments', () => {
  assert.equal(normalizeAuditUrl('audit-target.co.za/page?customer=private#section').href, 'https://audit-target.co.za/page')
  assert.equal(normalizeAuditUrl('http://audit-target.co.za/page').protocol, 'http:')
})

test('rejects unsafe address forms and non-standard ports before network access', () => {
  for (const address of [
    'localhost',
    'service.localhost',
    'http://127.0.0.1',
    'http://10.20.30.40',
    'http://169.254.169.254',
    'http://[::1]',
    'http://[::ffff:127.0.0.1]',
    'https://user:password@audit-target.co.za',
    'https://audit-target.co.za:8443',
    'ftp://audit-target.co.za',
  ]) {
    assert.throws(() => normalizeAuditUrl(address), WebsiteAuditError, address)
  }
})

test('allows only globally routable address ranges', () => {
  for (const address of ['127.0.0.1', '10.0.0.4', '100.64.0.1', '169.254.1.1', '192.168.1.2', '192.0.2.1', '224.0.0.1', '::1', 'fc00::1', 'fe80::1', '2001:db8::1', '::ffff:8.8.8.8']) {
    assert.equal(isPublicAddress(address), false, address)
  }
  assert.equal(isPublicAddress('1.1.1.1'), true)
  assert.equal(isPublicAddress('2001:4860:4860::8888'), true)
})

test('rejects a public hostname if any DNS answer is non-public', async () => {
  let requestCount = 0
  const dependencies = {
    resolveHost: async () => [
      { address: '93.184.216.34', family: 4 },
      { address: '10.0.0.8', family: 4 },
    ],
    requestPage: async () => {
      requestCount += 1
      return { statusCode: 200, contentType: 'text/html', body: Buffer.from(validHtml) }
    },
  }

  await assert.rejects(
    fetchPublicHtml('https://audit-target.co.za', AbortSignal.timeout(1000), dependencies),
    (error) => error instanceof WebsiteAuditError && error.code === 'unsafe_destination',
  )
  assert.equal(requestCount, 0)
})

test('validates a redirect target before making a second request', async () => {
  let requestCount = 0
  const dependencies = {
    resolveHost: async () => [{ address: '93.184.216.34', family: 4 }],
    requestPage: async () => {
      requestCount += 1
      return { statusCode: 302, location: 'http://127.0.0.1/private', body: Buffer.alloc(0) }
    },
  }

  await assert.rejects(
    fetchPublicHtml('https://audit-target.co.za', AbortSignal.timeout(1000), dependencies),
    (error) => error instanceof WebsiteAuditError && error.code === 'unsafe_destination',
  )
  assert.equal(requestCount, 1)
})

test('stops after the configured redirect limit', async () => {
  let requestCount = 0
  const dependencies = {
    resolveHost: async () => [{ address: '93.184.216.34', family: 4 }],
    requestPage: async () => {
      requestCount += 1
      return {
        statusCode: 302,
        location: `https://audit-target.co.za/redirect-${requestCount}`,
        body: Buffer.alloc(0),
      }
    },
  }

  await assert.rejects(
    fetchPublicHtml('https://audit-target.co.za', AbortSignal.timeout(1000), dependencies),
    (error) => error instanceof WebsiteAuditError && error.code === 'redirect_limit',
  )
  assert.equal(requestCount, MAX_REDIRECTS + 1)
})

test('rejects oversized and compressed HTML responses', async () => {
  const dependencies = (response) => ({
    resolveHost: async () => [{ address: '93.184.216.34', family: 4 }],
    requestPage: async () => response,
  })

  await assert.rejects(
    fetchPublicHtml('https://audit-target.co.za', AbortSignal.timeout(1000), dependencies({
      statusCode: 200,
      contentType: 'text/html',
      body: Buffer.alloc(MAX_RESPONSE_BYTES + 1),
    })),
    (error) => error instanceof WebsiteAuditError && error.code === 'response_too_large',
  )

  await assert.rejects(
    fetchPublicHtml('https://audit-target.co.za', AbortSignal.timeout(1000), dependencies({
      statusCode: 200,
      contentType: 'text/html',
      contentEncoding: 'gzip',
      body: Buffer.from(validHtml),
    })),
    (error) => error instanceof WebsiteAuditError && error.code === 'unsupported_content',
  )
})

test('honours the scan timeout while resolving a hostname', async () => {
  const dependencies = {
    resolveHost: () => new Promise(() => {}),
    requestPage: async () => {
      assert.fail('A request must not start before DNS resolution completes.')
    },
  }

  await assert.rejects(
    fetchPublicHtml('https://audit-target.co.za', AbortSignal.timeout(5), dependencies),
    (error) => error instanceof WebsiteAuditError && error.code === 'timeout',
  )
})

test('returns category totals that sum to 100 and grades the score thresholds', () => {
  const strong = audit()
  assert.deepEqual(strong.categories.map((category) => category.maxPoints), [25, 30, 30, 15])
  assert.equal(strong.categories.reduce((total, category) => total + category.maxPoints, 0), 100)
  assert.equal(strong.score, 100)
  assert.equal(strong.grade, 'Strong')

  const needsAttention = audit(validHtml.replace(/<meta property="og:[^"]+" content="[^"]+">/g, ''), {
    finalUrl: 'http://audit-target.co.za/',
    responseTimeMs: 2500,
  })
  assert.equal(needsAttention.score, 79)
  assert.equal(needsAttention.grade, 'Needs Attention')
})

test('validates JSON-LD, reports unavailable checks separately, and prioritizes failures', () => {
  const invalidJsonLd = audit(validHtml.replace(
    '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization"}</script>',
    '<script type="application/ld+json">{not valid JSON}</script>',
  ))
  const structuredData = invalidJsonLd.categories[1].checks.find((check) => check.name === 'Structured data')
  assert.equal(structuredData?.status, 'failed')
  assert.equal(structuredData?.awardedPoints, 0)

  const noMain = audit('<html><body><h1>Page</h1></body></html>')
  const heroCheck = noMain.categories[2].checks.find((check) => check.name === 'Hero call to action')
  const imageCheck = noMain.categories[3].checks.find((check) => check.name === 'Image alt coverage')
  assert.equal(heroCheck?.status, 'not_assessed')
  assert.equal(heroCheck?.passed, false)
  assert.equal(heroCheck?.awardedPoints, 0)
  assert.equal(imageCheck?.status, 'not_applicable')
  assert.equal(imageCheck?.passed, true)
  assert.equal(noMain.topPriorities.some((priority) => priority.name === 'Hero call to action'), false)
  assert.ok(noMain.topPriorities.length <= 3)
  assert.ok(noMain.topPriorities.every((priority, index, priorities) => index === 0 || priorities[index - 1].maxPoints >= priority.maxPoints))
})
