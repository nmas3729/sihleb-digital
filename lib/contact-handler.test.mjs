import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createContactPostHandler } from './contact-handler.ts'
import { ContactConfigurationError, getEmailMode } from './contact-env.ts'
import { deliverEnquiry, EnquiryDeliveryError } from './contact-delivery.ts'
import { getClientIp, RateLimitUnavailableError, verifyTurnstile } from './contact-security.ts'

const contactPayload = {
  formType: 'contact',
  turnstileToken: 'challenge-contact-1',
  name: 'A Customer',
  business: 'Example Studio',
  email: 'customer@example.co.za',
  phone: '+27 71 000 0000',
  service: 'Website design or redesign',
  package: 'Launch',
  budget: 'R8,000–R15,000',
  details: 'A new business website.',
  consent: true,
}

const expressPayload = {
  formType: 'express',
  turnstileToken: 'challenge-express-1',
  name: 'A Customer',
  business: 'Example Studio',
  email: 'customer@example.co.za',
  phone: '+27 71 000 0000',
  payment: 'R4,200 once-off',
  layout: 'Layout 01 — Editorial',
  ready: true,
  consent: true,
}

const testConfig = {
  resendApiKey: 'not-a-real-resend-key',
  contactEmail: 'studio@example.co.za',
  resendFromEmail: 'studio@example.co.za',
  turnstileSecretKey: 'not-a-real-turnstile-secret',
  turnstileSiteKey: 'not-a-real-site-key',
  upstashRestUrl: 'https://example.upstash.io',
  upstashRestToken: 'not-a-real-upstash-token',
}

function createDependencies(overrides = {}) {
  const calls = { rateLimit: 0, verify: 0, claim: 0, deliver: 0, enquiry: undefined }
  return {
    calls,
    dependencies: {
      getEmailMode: () => 'test',
      getAllowedOrigins: () => ['https://sihleb.co.za'],
      getTrustCloudflareProxy: () => false,
      getLiveContactConfig: () => testConfig,
      getClientIp: () => null,
      takeRateLimit: async () => {
        calls.rateLimit += 1
        return { success: true, resetAt: Date.now() + 60_000 }
      },
      verifyTurnstile: async (token, formType) => {
        calls.verify += 1
        return { success: true, hostname: 'sihleb.co.za', action: formType }
      },
      claimTurnstileToken: async () => {
        calls.claim += 1
        return true
      },
      deliverEnquiry: async (enquiry) => {
        calls.deliver += 1
        calls.enquiry = enquiry
        return 'mocked'
      },
      ...overrides,
    },
  }
}

function makeRequest(payload, options = {}) {
  const headers = new Headers({
    origin: 'https://sihleb.co.za',
    'content-type': 'application/json',
    ...options.headers,
  })
  return new Request('https://sihleb.co.za/api/contact', {
    method: 'POST',
    headers,
    body: typeof payload === 'string' ? payload : JSON.stringify(payload),
  })
}

test('valid contact and express requests reach the mock transport without claiming email delivery', async () => {
  for (const payload of [contactPayload, expressPayload]) {
    const { dependencies, calls } = createDependencies()
    const response = await createContactPostHandler(dependencies)(makeRequest(payload))
    assert.equal(response.status, 202)
    assert.deepEqual(await response.json(), { status: 'mocked' })
    assert.equal(calls.deliver, 1)
    assert.equal(calls.enquiry.formType, payload.formType)
  }
})

test('rejects missing required fields, invalid email and client-controlled delivery fields', async () => {
  for (const payload of [
    { ...contactPayload, email: '' },
    { ...contactPayload, email: 'not-an-email' },
    { ...expressPayload, ready: false },
    { ...contactPayload, recipient: 'attacker@example.com' },
    { ...contactPayload, EMAIL_MODE: 'live' },
  ]) {
    const { dependencies, calls } = createDependencies()
    const response = await createContactPostHandler(dependencies)(makeRequest(payload))
    assert.equal(response.status, 400)
    assert.equal(calls.deliver, 0)
  }
})

test('rejects non-JSON, oversized bodies and disallowed origins before processing', async () => {
  const { dependencies, calls } = createDependencies()
  const handler = createContactPostHandler(dependencies)
  const nonJson = await handler(makeRequest(JSON.stringify(contactPayload), {
    headers: { 'content-type': 'text/plain' },
  }))
  assert.equal(nonJson.status, 415)

  const oversized = await handler(makeRequest('x'.repeat(32 * 1024 + 1)))
  assert.equal(oversized.status, 413)

  const badOrigin = await handler(makeRequest(contactPayload, {
    headers: { origin: 'https://attacker.example' },
  }))
  assert.equal(badOrigin.status, 403)
  assert.equal(calls.rateLimit, 0)
})

test('rejects failed, wrong-host, wrong-action and reused Turnstile challenges', async () => {
  for (const verification of [
    { success: false, hostname: 'sihleb.co.za', action: 'contact' },
    { success: true, hostname: 'attacker.example', action: 'contact' },
    { success: true, hostname: 'sihleb.co.za', action: 'express' },
  ]) {
    const { dependencies, calls } = createDependencies({
      verifyTurnstile: async () => verification,
    })
    const response = await createContactPostHandler(dependencies)(makeRequest(contactPayload))
    assert.equal(response.status, 403)
    assert.equal(calls.deliver, 0)
  }

  const { dependencies, calls } = createDependencies({
    claimTurnstileToken: async () => false,
  })
  const reused = await createContactPostHandler(dependencies)(makeRequest(contactPayload))
  assert.equal(reused.status, 403)
  assert.equal(calls.deliver, 0)
})

test('returns 429 for rate limits and fails closed when the Redis limiter is unavailable', async () => {
  const limited = createDependencies({
    takeRateLimit: async () => ({ success: false, resetAt: Date.now() + 60_000 }),
  })
  const limitedResponse = await createContactPostHandler(limited.dependencies)(makeRequest(contactPayload))
  assert.equal(limitedResponse.status, 429)
  assert.ok(Number(limitedResponse.headers.get('retry-after')) > 0)

  const unavailable = createDependencies({
    takeRateLimit: async () => { throw new RateLimitUnavailableError() },
  })
  const unavailableResponse = await createContactPostHandler(unavailable.dependencies)(makeRequest(contactPayload))
  assert.equal(unavailableResponse.status, 503)
  assert.equal(unavailable.calls.deliver, 0)
})

test('does not expose delivery errors or personal information in responses', async () => {
  const { dependencies } = createDependencies({
    getEmailMode: () => 'live',
    takeRateLimit: async () => ({ success: true, resetAt: Date.now() + 60_000 }),
    verifyTurnstile: async (_token, formType) => ({ success: true, hostname: 'sihleb.co.za', action: formType }),
    claimTurnstileToken: async () => true,
    deliverEnquiry: async () => { throw new EnquiryDeliveryError() },
  })
  const response = await createContactPostHandler(dependencies)(makeRequest(contactPayload))
  const responseText = await response.text()
  assert.equal(response.status, 502)
  assert.equal(responseText.includes(contactPayload.name), false)
  assert.equal(responseText.includes(contactPayload.email), false)
  assert.equal(responseText.includes(testConfig.resendApiKey), false)
})

test('disabled mode returns unavailable without reading the body or invoking services', async () => {
  const { dependencies, calls } = createDependencies({
    getEmailMode: () => 'disabled',
    getAllowedOrigins: () => { assert.fail('Disabled mode must not evaluate other services.') },
  })
  const response = await createContactPostHandler(dependencies)(makeRequest(contactPayload))
  assert.equal(response.status, 503)
  assert.equal(calls.deliver, 0)
})

test('a test-mode result is explicitly a mock, and missing Turnstile tokens are rejected', async () => {
  const { dependencies, calls } = createDependencies()
  const mocked = await createContactPostHandler(dependencies)(makeRequest(contactPayload))
  assert.deepEqual(await mocked.json(), { status: 'mocked' })

  const missingToken = await createContactPostHandler(dependencies)(makeRequest({
    ...contactPayload,
    turnstileToken: '',
  }))
  assert.equal(missingToken.status, 400)
  assert.equal(calls.deliver, 1)
})

test('EMAIL_MODE defaults to disabled and ignores unknown values', () => {
  const originalMode = process.env.EMAIL_MODE
  try {
    delete process.env.EMAIL_MODE
    assert.equal(getEmailMode(), 'disabled')
    process.env.EMAIL_MODE = 'unexpected'
    assert.equal(getEmailMode(), 'disabled')
    process.env.EMAIL_MODE = 'test'
    assert.equal(getEmailMode(), 'test')
    process.env.EMAIL_MODE = 'live'
    assert.equal(getEmailMode(), 'live')
  } finally {
    if (originalMode === undefined) delete process.env.EMAIL_MODE
    else process.env.EMAIL_MODE = originalMode
  }
})

test('only trusts CF-Connecting-IP when the Cloudflare proxy flag is enabled', () => {
  const request = new Request('https://sihleb.co.za/api/contact', {
    headers: {
      'cf-connecting-ip': '203.0.113.15',
      'x-forwarded-for': '198.51.100.20',
    },
  })
  assert.equal(getClientIp(request, false), null)
  assert.equal(getClientIp(request, true), '203.0.113.15')
})

test('configuration failures are controlled and do not expose values', async () => {
  const { dependencies } = createDependencies({
    getEmailMode: () => 'live',
    getLiveContactConfig: () => { throw new ContactConfigurationError() },
  })
  const response = await createContactPostHandler(dependencies)(makeRequest(contactPayload))
  const responseText = await response.text()
  assert.equal(response.status, 503)
  assert.equal(responseText.includes(contactPayload.email), false)
})

test('test-mode delivery never calls Resend', async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async () => { assert.fail('Test mode must not make an HTTP request.') }
  try {
    assert.equal(await deliverEnquiry(contactPayload, 'test'), 'mocked')
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('Resend receives server-controlled addresses and escaped enquiry content', async () => {
  const originalFetch = globalThis.fetch
  let requestUrl = ''
  let requestBody
  globalThis.fetch = async (url, options) => {
    requestUrl = String(url)
    requestBody = JSON.parse(options.body)
    return new Response(JSON.stringify({ id: 'mock-email-id' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }

  try {
    const enquiry = { ...contactPayload, details: '<script>alert("x")</script>' }
    assert.equal(await deliverEnquiry(enquiry, 'live', testConfig), 'sent')
    assert.equal(requestUrl, 'https://api.resend.com/emails')
    assert.equal(requestBody.from, testConfig.resendFromEmail)
    assert.equal(requestBody.to, testConfig.contactEmail)
    assert.equal(requestBody.reply_to, enquiry.email)
    assert.match(requestBody.html, /&lt;script&gt;/)
    assert.equal(JSON.stringify(requestBody).includes(enquiry.turnstileToken), false)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('Resend rejection and timeout fail without becoming successful delivery', async () => {
  const originalFetch = globalThis.fetch
  try {
    globalThis.fetch = async () => new Response(JSON.stringify({ message: 'rejected' }), { status: 422 })
    await assert.rejects(deliverEnquiry(contactPayload, 'live', testConfig), EnquiryDeliveryError)

    globalThis.fetch = async () => { throw new DOMException('Request timed out.', 'TimeoutError') }
    await assert.rejects(deliverEnquiry(contactPayload, 'live', testConfig), EnquiryDeliveryError)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('test-mode Turnstile is mocked in process and live Siteverify uses the mocked fetch', async () => {
  const originalFetch = globalThis.fetch
  globalThis.fetch = async () => { assert.fail('Test mode must not call Cloudflare.') }
  try {
    assert.deepEqual(
      await verifyTurnstile('local-test-token', 'contact', null, ['https://sihleb.co.za'], 'test'),
      { success: true, hostname: 'sihleb.co.za', action: 'contact' },
    )
  } finally {
    globalThis.fetch = originalFetch
  }

  let requestUrl = ''
  globalThis.fetch = async (url) => {
    requestUrl = String(url)
    return new Response(JSON.stringify({
      success: true,
      hostname: 'sihleb.co.za',
      action: 'express',
    }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }
  try {
    assert.deepEqual(
      await verifyTurnstile('mocked-cloudflare-token', 'express', null, ['https://sihleb.co.za'], 'live', testConfig),
      { success: true, hostname: 'sihleb.co.za', action: 'express' },
    )
    assert.equal(requestUrl, 'https://challenges.cloudflare.com/turnstile/v0/siteverify')
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('Turnstile rejects Siteverify errors and network failures', async () => {
  const originalFetch = globalThis.fetch
  try {
    globalThis.fetch = async () => new Response('{}', { status: 503 })
    assert.deepEqual(
      await verifyTurnstile('challenge-token', 'contact', null, ['https://sihleb.co.za'], 'live', testConfig),
      { success: false },
    )

    globalThis.fetch = async () => { throw new Error('mock network failure') }
    assert.deepEqual(
      await verifyTurnstile('challenge-token', 'contact', null, ['https://sihleb.co.za'], 'live', testConfig),
      { success: false },
    )
  } finally {
    globalThis.fetch = originalFetch
  }
})
