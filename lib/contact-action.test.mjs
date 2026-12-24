import assert from 'node:assert/strict'
import { test } from 'node:test'
import { submitContactEnquiry, submitExpressEnquiry } from '../app/actions/forms.ts'
import { createContactPostHandler } from './contact-handler.ts'
import { getEmailMode, getLiveContactConfig } from './contact-env.ts'
import { deliverEnquiry } from './contact-delivery.ts'
import { isGenuineEmailDelivery } from './enquiry-success.ts'
import { getClientIp, RateLimitUnavailableError } from './contact-security.ts'
import { withContactActionTestRuntime } from './contact-action-test-runtime.ts'

const liveConfig = {
  resendApiKey: 'mock-resend-api-key',
  contactEmail: 'studio@example.co.za',
  resendFromEmail: 'studio@example.co.za',
  turnstileSecretKey: 'mock-turnstile-secret',
  turnstileSiteKey: 'mock-turnstile-site-key',
  upstashRestUrl: 'https://example.upstash.io',
  upstashRestToken: 'mock-upstash-rest-token',
}

function makeForm(formType, overrides = {}) {
  const values = formType === 'contact'
    ? {
      name: 'A Customer',
      business: 'Example Studio',
      email: 'customer@example.co.za',
      phone: '+27 71 000 0000',
      service: 'Website design or redesign',
      package: 'Launch',
      budget: 'R8,000–R15,000',
      details: 'A new business website.',
      consent: 'on',
      'cf-turnstile-response': 'contact-token',
    }
    : {
      name: 'A Customer',
      business: 'Example Studio',
      email: 'customer@example.co.za',
      phone: '+27 71 000 0000',
      plan: 'Express',
      consent: 'on',
      'cf-turnstile-response': 'managed-plan-token',
    }
  const formData = new FormData()
  for (const [key, value] of Object.entries({ ...values, ...overrides })) {
    if (value !== undefined) formData.append(key, value)
  }
  return formData
}

function createActionHarness(overrides = {}) {
  const calls = { rateLimit: [], verify: [], claim: [], delivery: [] }
  const dependencies = {
    getEmailMode,
    getAllowedOrigins: () => ['https://sihleb.co.za'],
    getLiveContactConfig: () => liveConfig,
    getClientIp,
    takeRateLimit: async (formType, clientIp, mode) => {
      calls.rateLimit.push({ formType, clientIp, mode })
      if (overrides.rateLimitError) throw new RateLimitUnavailableError()
      return { success: overrides.rateLimitAllowed !== false, resetAt: Date.now() + 60_000 }
    },
    verifyTurnstile: async (token, formType) => {
      calls.verify.push({ token, formType })
      return overrides.verification ?? { success: true, hostname: 'sihleb.co.za', action: formType }
    },
    claimTurnstileToken: async (token) => {
      calls.claim.push(token)
      return overrides.tokenClaimed !== false
    },
    deliverEnquiry: async (enquiry, mode, config) => {
      calls.delivery.push({ enquiry, mode })
      return deliverEnquiry(enquiry, mode, config)
    },
  }
  const post = createContactPostHandler(dependencies)

  async function run(action, formData, origin = 'https://sihleb.co.za') {
    return withContactActionTestRuntime({
      getHeaders: async () => new Headers({
        ...(origin === null ? {} : { origin }),
        'cf-connecting-ip': '203.0.113.31',
      }),
      post,
    }, () => action(formData))
  }

  return { calls, run }
}

async function withEmailMode(mode, callback) {
  const original = process.env.EMAIL_MODE
  if (mode === undefined) delete process.env.EMAIL_MODE
  else process.env.EMAIL_MODE = mode
  try {
    return await callback()
  } finally {
    if (original === undefined) delete process.env.EMAIL_MODE
    else process.env.EMAIL_MODE = original
  }
}

test('disabled mode fails closed for Contact and Managed Website Plans actions', async () => {
  await withEmailMode('disabled', async () => {
    for (const [action, formType] of [[submitContactEnquiry, 'contact'], [submitExpressEnquiry, 'managed-plan']]) {
      const harness = createActionHarness()
      const result = await harness.run(action, makeForm(formType))
      assert.deepEqual(result, {
        status: 'error',
        code: 'unavailable',
        message: 'Email enquiries are temporarily unavailable. Please use the separate WhatsApp option or try again later.',
        httpStatus: 503,
      })
      assert.equal(harness.calls.rateLimit.length, 0)
      assert.equal(harness.calls.delivery.length, 0)
    }
  })
})

test('project estimator structured details are preserved in test-mode contact delivery', async () => {
  await withEmailMode('test', async () => {
    const harness = createActionHarness()
    const estimatorDetails = [
      'ESTIMATOR REFERENCE: SE-SYNTH001',
      'Purchasing path: Once-Off Website Project',
      'Business: Synthetic QA Business',
      'Industry: Professional Services',
      'Budget band: R7,700–R13,699',
      'Timing: Within 30 days',
      'Estimate presented: R7,700',
      'Estimate type: one-off',
      'Internal qualification: Potential',
      'Recommended next action: Request clarification and arrange an appropriate discussion.',
      'Submitted: 2026-12-24T00:00:00.000Z',
    ].join('\n')
    const form = makeForm('contact')
    form.set('business', 'Synthetic QA Business')
    form.set('email', 'test@example.com')
    form.set('details', estimatorDetails)

    const result = await harness.run(submitContactEnquiry, form)
    assert.deepEqual(result, { status: 'mocked' })
    assert.equal(harness.calls.delivery.length, 1)
    assert.equal(harness.calls.delivery[0].mode, 'test')
    assert.equal(harness.calls.delivery[0].enquiry.details, estimatorDetails)
  })
})

test('estimator budget bands and complete enquiry details reach mocked Resend with consent', async () => {
  await withEmailMode('live', async () => {
    const originalFetch = globalThis.fetch
    const requests = []
    globalThis.fetch = async (_url, options) => {
      requests.push(JSON.parse(options.body))
      return Response.json({ id: 'mock-estimator-email-id' })
    }
    const budgetBands = [
      'Below R7,700',
      'R7,700–R13,699',
      'R13,700–R18,499',
      'R18,500–R31,999',
      'R32,000+',
      'Below R20,000',
      'R20,000–R34,999',
      'R35,000–R59,999',
      'R60,000–R99,999',
      'R100,000 or more',
      'Not sure yet',
    ]
    const estimatorDetails = [
      'ESTIMATOR REFERENCE: SE-SYNTH001',
      'Purchasing path: Once-Off Website Project',
      'Industry: Professional Services',
      'Location: Johannesburg',
      'Website: https://example.test',
      'Problem: Quotations and follow-ups take too long.',
      'Required functionality: enquiry forms and workflow automation',
      'Timing: Within 30 days',
      'Estimate presented: R13,700',
      'Internal qualification: Potential',
      'Recommended next action: Request clarification and arrange an appropriate discussion.',
      'Submitted: 2026-12-24T00:00:00.000Z',
    ].join('\n')

    try {
      for (const budget of budgetBands) {
        const form = makeForm('contact')
        form.set('name', 'Synthetic Customer')
        form.set('business', 'Synthetic QA Business')
        form.set('email', 'test@example.com')
        form.set('phone', '+27 71 000 0000')
        form.set('service', 'Website design or redesign')
        form.set('package', 'Launch')
        form.set('budget', budget)
        form.set('details', estimatorDetails)

        const harness = createActionHarness()
        const result = await harness.run(submitContactEnquiry, form)
        assert.deepEqual(result, { status: 'sent' }, `budget band should be accepted: ${budget}`)
      }

      assert.equal(requests.length, budgetBands.length)
      const email = requests[0]
      assert.equal(email.to, 'studio@example.co.za')
      assert.equal(email.reply_to, 'test@example.com')
      assert.match(email.text, /Name: Synthetic Customer/)
      assert.match(email.text, /Business: Synthetic QA Business/)
      assert.match(email.text, /Phone: \+27 71 000 0000/)
      assert.match(email.text, /Package: Launch/)
      assert.match(email.text, /Budget: Below R7,700/)
      assert.match(email.text, /Consent to contact: Yes/)
      for (const detail of estimatorDetails.split('\n')) assert.ok(email.text.includes(detail), detail)
      assert.ok(email.html.includes('Consent to contact'))
      assert.ok(email.html.includes('ESTIMATOR REFERENCE: SE-SYNTH001'))
    } finally {
      globalThis.fetch = originalFetch
    }
  })
})

test('test mode returns only a mock result and never calls Resend', async () => {
  await withEmailMode('test', async () => {
    const originalFetch = globalThis.fetch
    globalThis.fetch = async () => assert.fail('Test mode must never call Resend.')
    try {
      for (const [action, formType] of [[submitContactEnquiry, 'contact'], [submitExpressEnquiry, 'managed-plan']]) {
        const harness = createActionHarness()
        const result = await harness.run(action, makeForm(formType))
        assert.deepEqual(result, { status: 'mocked' })
        assert.equal(isGenuineEmailDelivery(true, result.status), false)
        assert.equal(harness.calls.rateLimit.length, 1)
        assert.equal(harness.calls.verify[0].formType, formType)
        assert.equal(harness.calls.delivery[0].mode, 'test')
      }
    } finally {
      globalThis.fetch = originalFetch
    }
  })
})

test('live mode reports success only after mocked Resend acceptance', async () => {
  await withEmailMode('live', async () => {
    const originalFetch = globalThis.fetch
    const requests = []
    globalThis.fetch = async (url, options) => {
      requests.push({ url: String(url), body: JSON.parse(options.body) })
      return Response.json({ id: 'mock-email-id' })
    }
    try {
      for (const [action, formType] of [[submitContactEnquiry, 'contact'], [submitExpressEnquiry, 'managed-plan']]) {
        const harness = createActionHarness()
        const result = await harness.run(action, makeForm(formType))
        assert.deepEqual(result, { status: 'sent' })
        assert.equal(isGenuineEmailDelivery(true, result.status), true)
      }
      assert.equal(requests.length, 2)
      assert.ok(requests.every(({ url }) => url === 'https://api.resend.com/emails'))
      assert.equal(requests[0].body.reply_to, 'customer@example.co.za')
      assert.equal(requests[1].body.subject.includes('MANAGED WEBSITE PLAN ENQUIRY'), true)
    } finally {
      globalThis.fetch = originalFetch
    }
  })
})

test('missing and unknown EMAIL_MODE values fail closed', async () => {
  for (const mode of [undefined, 'unknown']) {
    await withEmailMode(mode, async () => {
      const harness = createActionHarness()
      const result = await harness.run(submitExpressEnquiry, makeForm('managed-plan'))
      assert.equal(result.status, 'error')
      assert.equal(result.code, 'unavailable')
      assert.equal(result.httpStatus, 503)
      assert.equal(harness.calls.rateLimit.length, 0)
      assert.equal(harness.calls.delivery.length, 0)
    })
  }
})

test('live mode with missing sender configuration fails before rate limiting', async () => {
  await withEmailMode('live', async () => {
    const names = [
      'CONTACT_EMAIL', 'RESEND_FROM_EMAIL', 'NEXT_PUBLIC_TURNSTILE_SITE_KEY',
      'TURNSTILE_SECRET_KEY', 'RESEND_API_KEY', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN',
    ]
    const original = new Map(names.map((name) => [name, process.env[name]]))
    process.env.CONTACT_EMAIL = 'studio@example.co.za'
    delete process.env.RESEND_FROM_EMAIL
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY = 'mock-site-key'
    process.env.TURNSTILE_SECRET_KEY = 'mock-turnstile-secret'
    process.env.RESEND_API_KEY = 'mock-resend-api-key'
    process.env.UPSTASH_REDIS_REST_URL = 'https://example.upstash.io'
    process.env.UPSTASH_REDIS_REST_TOKEN = 'mock-upstash-rest-token'
    try {
      const harness = createActionHarness({ getLiveContactConfig })
      const post = createContactPostHandler({ getEmailMode, getAllowedOrigins: () => ['https://sihleb.co.za'], getLiveContactConfig, getClientIp, takeRateLimit: async () => { harness.calls.rateLimit.push('unexpected'); return { success: true, resetAt: Date.now() } }, verifyTurnstile: async () => { assert.fail('Missing sender must fail before Turnstile.') }, claimTurnstileToken: async () => { assert.fail('Missing sender must fail before claiming.') }, deliverEnquiry: async () => { assert.fail('Missing sender must never deliver.') }, })
      const result = await withContactActionTestRuntime({
        getHeaders: async () => new Headers({ origin: 'https://sihleb.co.za' }),
        post,
      }, () => submitContactEnquiry(makeForm('contact')))
      assert.equal(result.status, 'error')
      assert.equal(result.code, 'service_unavailable')
      assert.equal(result.httpStatus, 503)
      assert.equal(harness.calls.rateLimit.length, 0)
    } finally {
      for (const [name, value] of original) {
        if (value === undefined) delete process.env[name]
        else process.env[name] = value
      }
    }
  })
})

test('invalid form fields and overlong values are rejected before rate limiting', async () => {
  await withEmailMode('test', async () => {
    for (const form of [
      makeForm('contact', { name: 'A' }),
      makeForm('contact', { details: 'x'.repeat(2001) }),
      makeForm('managed-plan', { email: 'bad address' }),
    ]) {
      const harness = createActionHarness()
      const action = form.get('service') === null ? submitExpressEnquiry : submitContactEnquiry
      const result = await harness.run(action, form)
      assert.equal(result.status, 'error')
      assert.equal(result.code, 'validation_error')
      assert.equal(harness.calls.rateLimit.length, 0)
      assert.equal(harness.calls.verify.length, 0)
    }
  })
})

test('unsupported and duplicate FormData fields fail before the shared handler', async () => {
  await withEmailMode('test', async () => {
    const invalidForms = [
      makeForm('contact'),
      makeForm('managed-plan'),
    ]
    invalidForms[0].append('recipient', 'attacker@example.com')
    invalidForms[1].append('name', 'Duplicate name')

    for (const [index, form] of invalidForms.entries()) {
      const harness = createActionHarness()
      const action = index === 0 ? submitContactEnquiry : submitExpressEnquiry
      const result = await harness.run(action, form)
      assert.equal(result.code, 'invalid_request')
      assert.equal(harness.calls.rateLimit.length, 0)
      assert.equal(harness.calls.verify.length, 0)
    }
  })
})

test('oversized serialized action input is rejected by the shared 32 KiB request guard', async () => {
  await withEmailMode('test', async () => {
    const harness = createActionHarness()
    const result = await harness.run(submitContactEnquiry, makeForm('contact', { details: 'x'.repeat(40_000) }))
    assert.equal(result.status, 'error')
    assert.equal(result.code, 'request_too_large')
    assert.equal(result.httpStatus, 413)
    assert.equal(harness.calls.rateLimit.length, 0)
  })
})

test('missing token and disallowed or missing Origin are rejected before rate limiting', async () => {
  await withEmailMode('test', async () => {
    const missingToken = createActionHarness()
    const result = await missingToken.run(submitContactEnquiry, makeForm('contact', { 'cf-turnstile-response': '' }))
    assert.equal(result.code, 'validation_error')
    assert.equal(missingToken.calls.rateLimit.length, 0)

    for (const origin of ['https://attacker.example', null]) {
      const harness = createActionHarness()
      const denied = await harness.run(submitContactEnquiry, makeForm('contact'), origin)
      assert.equal(denied.code, 'origin_not_allowed')
      assert.equal(denied.httpStatus, 403)
      assert.equal(harness.calls.rateLimit.length, 0)
    }
  })
})

test('wrong Turnstile action or hostname is rejected for each form type', async () => {
  await withEmailMode('test', async () => {
    for (const [action, formType, verification] of [
      [submitContactEnquiry, 'contact', { success: true, hostname: 'sihleb.co.za', action: 'managed-plan' }],
      [submitExpressEnquiry, 'managed-plan', { success: true, hostname: 'sihleb.co.za', action: 'express' }],
      [submitContactEnquiry, 'contact', { success: true, hostname: 'attacker.example', action: 'contact' }],
    ]) {
      const harness = createActionHarness({ verification })
      const result = await harness.run(action, makeForm(formType))
      assert.equal(result.code, 'turnstile_failed')
      assert.equal(result.httpStatus, 403)
      assert.equal(harness.calls.delivery.length, 0)
    }
  })
})

test('reused Turnstile tokens are rejected without delivery', async () => {
  await withEmailMode('test', async () => {
    const harness = createActionHarness({ tokenClaimed: false })
    const result = await harness.run(submitExpressEnquiry, makeForm('managed-plan'))
    assert.equal(result.code, 'turnstile_reused')
    assert.equal(result.httpStatus, 403)
    assert.equal(harness.calls.delivery.length, 0)
  })
})

test('rate-limit rejection and provider failure fail closed before Turnstile', async () => {
  await withEmailMode('live', async () => {
    for (const overrides of [{ rateLimitAllowed: false }, { rateLimitError: true }]) {
      const harness = createActionHarness(overrides)
      const result = await harness.run(submitContactEnquiry, makeForm('contact'))
      assert.equal(result.status, 'error')
      assert.equal(result.httpStatus, overrides.rateLimitAllowed === false ? 429 : 503)
      assert.equal(harness.calls.verify.length, 0)
      assert.equal(harness.calls.delivery.length, 0)
    }
  })
})

test('Contact action email content is escaped before mocked live delivery', async () => {
  await withEmailMode('live', async () => {
    const originalFetch = globalThis.fetch
    let requestBody
    globalThis.fetch = async (_url, options) => {
      requestBody = JSON.parse(options.body)
      return Response.json({ id: 'mock-email-id' })
    }
    try {
      const harness = createActionHarness()
      const result = await harness.run(submitContactEnquiry, makeForm('contact', {
        details: '<script>alert("x")</script> &',
      }))
      assert.deepEqual(result, { status: 'sent' })
      assert.match(requestBody.html, /&lt;script&gt;alert\(&quot;x&quot;\)&lt;\/script&gt; &amp;/)
      assert.doesNotMatch(requestBody.html, /<script>/)
    } finally {
      globalThis.fetch = originalFetch
    }
  })
})

test('action failure results retain stable error codes and user-facing messages', async () => {
  await withEmailMode('test', async () => {
    const harness = createActionHarness({ rateLimitAllowed: false })
    const result = await harness.run(submitExpressEnquiry, makeForm('managed-plan'))
    assert.deepEqual(result, {
      status: 'error',
      code: 'rate_limited',
      message: 'Too many enquiries have been sent. Please wait a little while and try again.',
      httpStatus: 429,
    })
  })
})