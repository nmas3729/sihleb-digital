import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createContactPostHandler } from './contact-handler.ts'
import { getContactFormApiError } from './contact-form-errors.ts'
import { ContactValidationError, isValidEmailAddress, parseEnquiry } from './contact-validation.ts'
import { isGenuineEmailDelivery } from './enquiry-success.ts'
import { ContactConfigurationError, getEmailMode, getLiveContactConfig } from './contact-env.ts'
import { deliverEnquiry, EnquiryDeliveryError } from './contact-delivery.ts'
import { claimTurnstileToken, RateLimitUnavailableError, takeEnquiryRateLimit, verifyTurnstile } from './contact-security.ts'
import { getSafeErrorDetails } from './contact-diagnostics.ts'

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

const managedPlanPayload = {
  formType: 'managed-plan',
  turnstileToken: 'challenge-managed-plan-1',
  name: 'A Customer',
  business: 'Example Studio',
  email: 'customer@example.co.za',
  phone: '+27 71 000 0000',
  plan: 'Express',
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

test('only a successful sent response qualifies for the confirmation dialog', () => {
  assert.equal(isGenuineEmailDelivery(true, 'sent'), true)

  for (const [responseOk, responseStatus] of [
    [true, 'mocked'],
    [false, undefined],
    [false, 'sent'],
    [false, 'turnstile_failed'],
    [false, 'rate_limited'],
    [false, 'unavailable'],
    [false, 'delivery_failed'],
    [false, 'validation_error'],
    [false, 'origin_not_allowed'],
  ]) {
    assert.equal(isGenuineEmailDelivery(responseOk, responseStatus), false)
  }
})

function getValidationFields(payload) {
  let thrown
  try {
    parseEnquiry(payload)
  } catch (error) {
    thrown = error
  }
  assert.ok(thrown instanceof ContactValidationError)
  return thrown.fields
}

test('email validation trims outer whitespace and accepts standard and international domains', () => {
  for (const email of [
    ' customer+projects@example.co.za ',
    "o'hara@sub-domain.example.museum",
    'customer@bücher.example',
  ]) {
    assert.equal(isValidEmailAddress(email), true, email)
  }
})

test('email validation rejects malformed local parts, domains, whitespace and excessive lengths', () => {
  for (const email of [
    '@example.com',
    'customer@',
    'customer.example.com',
    'customer@@example.com',
    '.customer@example.com',
    'customer.@example.com',
    'first..last@example.com',
    'customer@-example.com',
    'customer@example-.com',
    'customer@example..com',
    'customer@bad_domain.com',
    'customer@localhost',
    'customer @example.com',
    `${'a'.repeat(65)}@example.com`,
    `customer@${'a'.repeat(64)}.example`,
    `${'a'.repeat(64)}@${'b'.repeat(63)}.${'c'.repeat(63)}.${'d'.repeat(63)}.${'e'.repeat(3)}`,
  ]) {
    assert.equal(isValidEmailAddress(email), false, email)
  }
})

test('Contact enforces name, email, service and consent with field-specific errors', () => {
  const invalidCases = [
    [{ ...contactPayload, name: undefined }, 'name'],
    [{ ...contactPayload, name: '   ' }, 'name'],
    [{ ...contactPayload, name: 'A' }, 'name'],
    [{ ...contactPayload, name: 'A'.repeat(101) }, 'name'],
    [{ ...contactPayload, name: 'First\nLast' }, 'name'],
    [{ ...contactPayload, name: 'First\u0085Last' }, 'name'],
    [{ ...contactPayload, email: undefined }, 'email'],
    [{ ...contactPayload, email: 'first..last@example.com' }, 'email'],
    [{ ...contactPayload, email: 'customer@bad..example' }, 'email'],
    [{ ...contactPayload, service: 'Unapproved service' }, 'service'],
    [{ ...contactPayload, consent: false }, 'consent'],
    [{ ...contactPayload, email: 'customer@example.com\r\nBcc: other@example.com' }, 'email'],
  ]

  for (const [payload, field] of invalidCases) {
    assert.ok(getValidationFields(payload)[field], `expected a ${field} error`)
  }
})

test('Contact website requirements rejects missing, empty and whitespace-only selections', async () => {
  for (const service of [undefined, '', '   ']) {
    const payload = { ...contactPayload, service }
    const { dependencies, calls } = createDependencies()
    const response = await createContactPostHandler(dependencies)(makeRequest(payload))
    const body = await response.json()

    assert.equal(response.status, 400)
    assert.equal(body.error.code, 'validation_error')
    assert.equal(body.error.fields.service, 'Choose an option to continue.')
    assert.equal(calls.deliver, 0)
  }
})

test('Contact accepts omitted optional phone and optional missing or whitespace-only project details', () => {
  const withoutOptionalFields = { ...contactPayload }
  delete withoutOptionalFields.phone
  delete withoutOptionalFields.details
  const missing = parseEnquiry(withoutOptionalFields).enquiry
  assert.equal(missing.phone, '')
  assert.equal(missing.details, '')

  const whitespaceOnly = parseEnquiry({ ...contactPayload, phone: '', details: '   ' }).enquiry
  assert.equal(whitespaceOnly.phone, '')
  assert.equal(whitespaceOnly.details, '')
})

test('telephone validation accepts local and international numbers without rewriting them', () => {
  for (const phone of ['082 123 4567', '+27 (0)82-123-4567', '+1 (415) 555-2671']) {
    const contact = parseEnquiry({ ...contactPayload, phone }).enquiry
    assert.equal(contact.phone, phone)
    const managedPlan = parseEnquiry({ ...managedPlanPayload, phone }).enquiry
    assert.equal(managedPlan.phone, phone)
  }
})

test('telephone validation rejects punctuation-only, malformed, too-short, too-long and overlength values', () => {
  for (const phone of ['++++++', '()--()', '123456', '1'.repeat(16), '1'.repeat(41), '+27 (082 123 4567']) {
    assert.ok(getValidationFields({ ...contactPayload, phone }).phone, `expected phone error for ${phone}`)
    assert.ok(getValidationFields({ ...managedPlanPayload, phone }).phone, `expected managed-plan phone error for ${phone}`)
  }
})

test('managed-plan requires the shared enquiry fields, a valid plan and consent', () => {
  const invalidCases = [
    [{ ...managedPlanPayload, name: undefined }, 'name'],
    [{ ...managedPlanPayload, name: ' ' }, 'name'],
    [{ ...managedPlanPayload, business: undefined }, 'business'],
    [{ ...managedPlanPayload, business: ' ' }, 'business'],
    [{ ...managedPlanPayload, email: undefined }, 'email'],
    [{ ...managedPlanPayload, email: 'not-an-email' }, 'email'],
    [{ ...managedPlanPayload, phone: undefined }, 'phone'],
    [{ ...managedPlanPayload, phone: '-------' }, 'phone'],
    [{ ...managedPlanPayload, plan: undefined }, 'plan'],
    [{ ...managedPlanPayload, plan: 'R4,200 once-off' }, 'plan'],
    [{ ...managedPlanPayload, plan: 'Custom plan' }, 'plan'],
    [{ ...managedPlanPayload, consent: undefined }, 'consent'],
    [{ ...managedPlanPayload, consent: false }, 'consent'],
    [{ ...managedPlanPayload, business: 'B'.repeat(121) }, 'business'],
    [{ ...managedPlanPayload, email: 'e'.repeat(246) + '@example.com' }, 'email'],
  ]

  for (const [payload, field] of invalidCases) {
    assert.ok(getValidationFields(payload)[field], `expected a ${field} error`)
  }
})

test('managed-plan accepts exactly the five currently offered plans', () => {
  for (const plan of ['Express', 'Essential', 'Launch', 'Growth', 'Signature']) {
    assert.equal(parseEnquiry({ ...managedPlanPayload, plan }).enquiry.plan, plan)
  }
})

test('server returns field errors without echoing submitted data', async () => {
  const { dependencies, calls } = createDependencies()
  const payload = { ...contactPayload, name: 'A', email: 'invalid@example..com', phone: '++++++' }
  const response = await createContactPostHandler(dependencies)(makeRequest(payload))
  const body = await response.json()

  assert.equal(response.status, 400)
  assert.equal(body.error.code, 'validation_error')
  assert.equal(body.error.message, 'Please correct the highlighted fields.')
  assert.ok(body.error.fields.name)
  assert.ok(body.error.fields.email)
  assert.ok(body.error.fields.phone)
  assert.equal(JSON.stringify(body).includes(payload.email), false)
  assert.equal(calls.deliver, 0)
})

test('client field-error parsing accepts only known string fields', () => {
  assert.deepEqual(getContactFormApiError({
    error: {
      code: 'validation_error',
      message: 'Please correct the highlighted fields.',
      fields: { email: 'Enter a valid email address.', recipient: 'private value', phone: 4 },
    },
  }, ['email', 'phone']), {
    code: 'validation_error',
    message: 'Please correct the highlighted fields.',
    fields: { email: 'Enter a valid email address.' },
  })
  assert.deepEqual(getContactFormApiError({ error: null }, ['email']), { fields: {} })
})

function createDependencies(overrides = {}) {
  const calls = { rateLimit: 0, verify: 0, claim: 0, deliver: 0, enquiry: undefined }
  return {
    calls,
    dependencies: {
      getEmailMode: () => 'test',
      getAllowedOrigins: () => ['https://sihleb.co.za'],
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

test('valid contact and managed-plan requests reach the mock transport without claiming email delivery', async () => {
  for (const payload of [contactPayload, managedPlanPayload]) {
    const { dependencies, calls } = createDependencies()
    const response = await createContactPostHandler(dependencies)(makeRequest(payload))
    assert.equal(response.status, 202)
    assert.deepEqual(await response.json(), { status: 'mocked' })
    assert.equal(calls.deliver, 1)
    assert.equal(calls.enquiry.formType, payload.formType)
    if (payload.formType === 'managed-plan') {
      assert.equal(calls.enquiry.plan, payload.plan)
      assert.equal(calls.enquiry.phone, payload.phone)
    }
  }
})

test('rejects missing required fields, invalid email and client-controlled delivery fields', async () => {
  for (const payload of [
    { ...contactPayload, email: '' },
    { ...contactPayload, email: 'not-an-email' },
    { ...managedPlanPayload, plan: 'R4,200 once-off' },
    { ...contactPayload, recipient: 'attacker@example.com' },
    { ...contactPayload, from: 'attacker@example.com' },
    { ...contactPayload, to: 'attacker@example.com' },
    { ...contactPayload, EMAIL_MODE: 'live' },
    { ...managedPlanPayload, RESEND_FROM_EMAIL: 'attacker@example.com' },
    { ...managedPlanPayload, CONTACT_EMAIL: 'attacker@example.com' },
    { ...managedPlanPayload, payment: 'R4,200 once-off' },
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
  for (const payload of [contactPayload, managedPlanPayload]) {
    const limited = createDependencies({
      takeRateLimit: async () => ({ success: false, resetAt: Date.now() + 60_000 }),
    })
    const limitedResponse = await createContactPostHandler(limited.dependencies)(makeRequest(payload))
    assert.equal(limitedResponse.status, 429)
    assert.ok(Number(limitedResponse.headers.get('retry-after')) > 0)

    const unavailable = createDependencies({
      takeRateLimit: async () => { throw new RateLimitUnavailableError() },
    })
    const unavailableResponse = await createContactPostHandler(unavailable.dependencies)(makeRequest(payload))
    assert.equal(unavailableResponse.status, 503)
    assert.equal(unavailable.calls.deliver, 0)
  }
})

test('test-mode rate limits are 5 contact and 3 Express submissions per hour', async () => {
  const contactIp = '198.51.100.189'
  const expressIp = '203.0.113.189'

  for (let attempt = 0; attempt < 5; attempt += 1) {
    assert.equal((await takeEnquiryRateLimit('contact', contactIp, 'test')).success, true)
  }
  const contactLimit = await takeEnquiryRateLimit('contact', contactIp, 'test')
  assert.equal(contactLimit.success, false)
  assert.ok(contactLimit.resetAt > Date.now())

  for (let attempt = 0; attempt < 3; attempt += 1) {
    assert.equal((await takeEnquiryRateLimit('managed-plan', expressIp, 'test')).success, true)
  }
  const expressLimit = await takeEnquiryRateLimit('managed-plan', expressIp, 'test')
  assert.equal(expressLimit.success, false)
  assert.ok(expressLimit.resetAt > Date.now())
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

test('Resend identifies managed-plan enquiries, the selected plan and phone number', async () => {
  const originalFetch = globalThis.fetch
  const requests = []
  globalThis.fetch = async (url, options) => {
    requests.push({ url: String(url), body: JSON.parse(options.body) })
    return new Response(JSON.stringify({ id: 'mock-email-id' }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }

  try {
    const contact = { ...contactPayload, details: '<script>alert("x")</script>' }
    const managedPlan = { ...managedPlanPayload, email: 'plans@example.co.za', plan: 'Growth' }
    assert.equal(await deliverEnquiry(contact, 'live', testConfig), 'sent')
    assert.equal(await deliverEnquiry(managedPlan, 'live', testConfig), 'sent')

    const [contactRequest, managedPlanRequest] = requests
    assert.equal(contactRequest.url, 'https://api.resend.com/emails')
    assert.equal(managedPlanRequest.url, 'https://api.resend.com/emails')

    for (const request of requests) {
      assert.equal(request.body.from, testConfig.resendFromEmail)
      assert.equal(request.body.to, testConfig.contactEmail)
      assert.equal(JSON.stringify(request.body).includes(contact.turnstileToken), false)
      assert.equal(JSON.stringify(request.body).includes(managedPlan.turnstileToken), false)
    }

    assert.equal(contactRequest.body.reply_to, contact.email)
    assert.equal(contactRequest.body.subject, '🔴 [CONTACT ENQUIRY] New website project enquiry')
    assert.match(contactRequest.body.text, /^🔴 \[CONTACT ENQUIRY\]/)
    assert.match(contactRequest.body.html, /background-color:#DC2626/)
    assert.match(contactRequest.body.html, />CONTACT ENQUIRY</)
    assert.match(contactRequest.body.html, /&lt;script&gt;/)
    assert.match(contactRequest.body.text, /Project details: <script>alert\("x"\)<\/script>/)
    assert.doesNotMatch(contactRequest.body.subject, /EXPRESS ENQUIRY/)
    assert.doesNotMatch(contactRequest.body.text, /EXPRESS ENQUIRY/)
    assert.doesNotMatch(contactRequest.body.html, /EXPRESS ENQUIRY/)
    assert.doesNotMatch(contactRequest.body.text, /Payment option:|Layout choice:/)

    assert.equal(managedPlanRequest.body.subject, '🔵 [MANAGED WEBSITE PLAN ENQUIRY] New SihleB Managed Website Plan enquiry — Growth')
    assert.equal(managedPlanRequest.body.reply_to, managedPlan.email)
    assert.match(managedPlanRequest.body.text, /^🔵 \[MANAGED WEBSITE PLAN ENQUIRY\]/)
    assert.match(managedPlanRequest.body.html, /background-color:#0088FF/)
    assert.match(managedPlanRequest.body.html, />MANAGED WEBSITE PLAN ENQUIRY</)
    assert.match(managedPlanRequest.body.text, /Selected plan: Growth/)
    assert.match(managedPlanRequest.body.text, /Phone: \+27 71 000 0000/)
    assert.doesNotMatch(managedPlanRequest.body.text, /R4,200 once-off|12-month plan|Layout choice:/)
    assert.doesNotMatch(managedPlanRequest.body.subject, /CONTACT ENQUIRY/)
    assert.doesNotMatch(managedPlanRequest.body.text, /CONTACT ENQUIRY/)
    assert.doesNotMatch(managedPlanRequest.body.html, /CONTACT ENQUIRY/)
    assert.doesNotMatch(managedPlanRequest.body.text, /Project details:|Service:|Budget:/)
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('Resend rejection and timeout fail without becoming successful delivery', async () => {
  const originalFetch = globalThis.fetch
  const originalAbortTimeout = AbortSignal.timeout
  const originalError = console.error
  const logLines = []
  console.error = (...args) => logLines.push(args.join(' '))
  try {
    globalThis.fetch = async () => new Response(JSON.stringify({ message: 'rejected' }), { status: 422 })
    await assert.rejects(deliverEnquiry(contactPayload, 'live', testConfig), EnquiryDeliveryError)

    globalThis.fetch = async () => { throw new DOMException('Request timed out.', 'TimeoutError') }
    await assert.rejects(deliverEnquiry(contactPayload, 'live', testConfig), EnquiryDeliveryError)
    AbortSignal.timeout = () => { throw new Error('Local delivery setup failure.') }
    await assert.rejects(deliverEnquiry(contactPayload, 'live', testConfig), EnquiryDeliveryError)
    const logs = logLines.join('\n')
    assert.match(logs, /"reason":"resend_provider_error"/)
    assert.match(logs, /"reason":"resend_exception"/)
    assert.doesNotMatch(logs, new RegExp(contactPayload.email))
    assert.doesNotMatch(logs, new RegExp(testConfig.resendApiKey))
  } finally {
    globalThis.fetch = originalFetch
    AbortSignal.timeout = originalAbortTimeout
    console.error = originalError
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
      action: 'managed-plan',
    }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    })
  }
  try {
    assert.deepEqual(
      await verifyTurnstile('mocked-cloudflare-token', 'managed-plan', null, ['https://sihleb.co.za'], 'live', testConfig),
      { success: true, hostname: 'sihleb.co.za', action: 'managed-plan' },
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

test('diagnostic error summaries redact emails, phones and configured secret values', () => {
  const originalApiKey = process.env.RESEND_API_KEY
  const secret = 'diagnostic-test-secret-value'
  try {
    process.env.RESEND_API_KEY = secret
    const details = getSafeErrorDetails({
      name: 'ResendError',
      message: `Rejected private@example.com ${secret} at +27 71 000 0000`,
      statusCode: 422,
    })

    assert.equal(details.errorName, 'ResendError')
    assert.equal(details.statusCode, 422)
    assert.doesNotMatch(JSON.stringify(details), /private@example\.com|diagnostic-test-secret-value|\+27 71 000 0000/)
  } finally {
    if (originalApiKey === undefined) delete process.env.RESEND_API_KEY
    else process.env.RESEND_API_KEY = originalApiKey
  }
})

test('live configuration reports every failed config key without exposing values', () => {
  const names = [
    'CONTACT_EMAIL',
    'RESEND_FROM_EMAIL',
    'NEXT_PUBLIC_TURNSTILE_SITE_KEY',
    'TURNSTILE_SECRET_KEY',
    'RESEND_API_KEY',
    'UPSTASH_REDIS_REST_URL',
    'UPSTASH_REDIS_REST_TOKEN',
  ]
  const original = new Map(names.map((name) => [name, process.env[name]]))

  try {
    process.env.CONTACT_EMAIL = 'invalid-address'
    process.env.RESEND_FROM_EMAIL = 'studio@example.co.za'
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = 'valid-site-key'
    process.env.TURNSTILE_SECRET_KEY = 'short'
    process.env.RESEND_API_KEY = 'valid-resend-api-key'
    process.env.UPSTASH_REDIS_REST_URL = 'http://redis.example'
    process.env.UPSTASH_REDIS_REST_TOKEN = 'valid-upstash-token'

    assert.throws(getLiveContactConfig, (error) => {
      assert.ok(error instanceof ContactConfigurationError)
      assert.deepEqual(error.failedKeys, ['contactEmail', 'turnstileSecretKey', 'upstashRestUrl'])
      assert.doesNotMatch(error.message, /invalid-address|valid-resend-api-key|valid-upstash-token/)
      return true
    })
  } finally {
    for (const [name, value] of original) {
      if (value === undefined) delete process.env[name]
      else process.env[name] = value
    }
  }
})

test('live configuration requires an explicitly configured Resend sender', () => {
  const names = [
    'CONTACT_EMAIL',
    'RESEND_FROM_EMAIL',
    'NEXT_PUBLIC_TURNSTILE_SITE_KEY',
    'TURNSTILE_SECRET_KEY',
    'RESEND_API_KEY',
    'UPSTASH_REDIS_REST_URL',
    'UPSTASH_REDIS_REST_TOKEN',
  ]
  const original = new Map(names.map((name) => [name, process.env[name]]))

  try {
    process.env.CONTACT_EMAIL = 'studio@example.co.za'
    delete process.env.RESEND_FROM_EMAIL
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = 'valid-site-key'
    process.env.TURNSTILE_SECRET_KEY = 'valid-turnstile-secret'
    process.env.RESEND_API_KEY = 'valid-resend-api-key'
    process.env.UPSTASH_REDIS_REST_URL = 'https://example.upstash.io'
    process.env.UPSTASH_REDIS_REST_TOKEN = 'valid-upstash-token'

    assert.throws(getLiveContactConfig, (error) => {
      assert.ok(error instanceof ContactConfigurationError)
      assert.deepEqual(error.failedKeys, ['resendFromEmail'])
      return true
    })
  } finally {
    for (const [name, value] of original) {
      if (value === undefined) delete process.env[name]
      else process.env[name] = value
    }
  }
})

test('validation diagnostics log field names only', async () => {
  const originalWarn = console.warn
  const logLines = []
  console.warn = (...args) => logLines.push(args.join(' '))
  try {
    const { dependencies } = createDependencies()
    const response = await createContactPostHandler(dependencies)(makeRequest({
      ...contactPayload,
      name: 'A',
      email: 'private.person@example.co.za',
    }))

    assert.equal(response.status, 400)
    const logs = logLines.join('\n')
    assert.match(logs, /"reason":"validation_failed"/)
    assert.match(logs, /"fieldNames":\["name"\]/)
    assert.doesNotMatch(logs, /private\.person@example\.co\.za/)
  } finally {
    console.warn = originalWarn
  }
})

test('Turnstile diagnostics include provider codes and hostname/action comparisons, not tokens', async () => {
  const originalFetch = globalThis.fetch
  const originalWarn = console.warn
  const logLines = []
  const token = 'sensitive-turnstile-challenge-token'
  globalThis.fetch = async () => new Response(JSON.stringify({
    success: false,
    hostname: 'attacker.example',
    action: 'contact',
    'error-codes': ['invalid-input-secret'],
  }), { status: 400 })
  console.warn = (...args) => logLines.push(args.join(' '))

  try {
    assert.deepEqual(
      await verifyTurnstile(token, 'contact', null, ['https://sihleb.co.za'], 'live', testConfig),
      { success: false },
    )
    const logs = logLines.join('\n')
    assert.match(logs, /"reason":"turnstile_siteverify_failed"/)
    assert.match(logs, /"errorCodes":\["invalid-input-secret"\]/)
    assert.match(logs, /"actionMatchesExpected":true/)
    assert.match(logs, /"hostnameMatchesAllowed":false/)
    assert.match(logs, /"returnedHostname":"attacker\.example"/)
    assert.doesNotMatch(logs, new RegExp(token))
  } finally {
    globalThis.fetch = originalFetch
    console.warn = originalWarn
  }
})

test('local security bypass requires an exact opt-in and never applies in production', async () => {
  const originalNodeEnv = process.env.NODE_ENV
  const originalBypass = process.env.CONTACT_DEV_BYPASS_SECURITY
  const originalWarn = console.warn
  const logLines = []
  console.warn = (...args) => logLines.push(args.join(' '))
  const allowedOrigins = ['http://localhost:3000']
  try {
    process.env.NODE_ENV = 'development'
    process.env.CONTACT_DEV_BYPASS_SECURITY = 'true'
    assert.deepEqual(
      await verifyTurnstile('local-token', 'contact', null, allowedOrigins, 'live'),
      { success: true, hostname: 'localhost', action: 'contact' },
    )
    assert.equal((await takeEnquiryRateLimit('contact', null, 'live')).success, true)
    assert.equal(await claimTurnstileToken('local-token', 'live'), true)
    assert.match(logLines.join('\n'), /"reason":"contact_dev_security_bypass"/)

    process.env.NODE_ENV = 'production'
    assert.deepEqual(
      await verifyTurnstile('local-token', 'contact', null, allowedOrigins, 'live'),
      { success: false },
    )
    await assert.rejects(takeEnquiryRateLimit('contact', null, 'live'), RateLimitUnavailableError)
    assert.equal(await claimTurnstileToken('local-token', 'live'), false)

    process.env.NODE_ENV = 'development'
    delete process.env.CONTACT_DEV_BYPASS_SECURITY
    assert.deepEqual(
      await verifyTurnstile('local-token', 'contact', null, allowedOrigins, 'live'),
      { success: false },
    )
    await assert.rejects(takeEnquiryRateLimit('contact', null, 'live'), RateLimitUnavailableError)
    assert.equal(await claimTurnstileToken('local-token', 'live'), false)
  } finally {
    if (originalNodeEnv === undefined) delete process.env.NODE_ENV
    else process.env.NODE_ENV = originalNodeEnv
    if (originalBypass === undefined) delete process.env.CONTACT_DEV_BYPASS_SECURITY
    else process.env.CONTACT_DEV_BYPASS_SECURITY = originalBypass
    console.warn = originalWarn
  }
})
