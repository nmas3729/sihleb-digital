import assert from 'node:assert/strict'
import { test } from 'node:test'
import { TurnstileVerificationUnavailableError, verifyTurnstileToken } from './turnstile.ts'

test('verifies tokens with Cloudflare Siteverify and includes the validated visitor IP', async () => {
  const originalFetch = globalThis.fetch
  let request
  globalThis.fetch = async (url, options) => {
    request = { url: String(url), options }
    return Response.json({ success: true, hostname: 'sihleb.co.za', action: 'contact' })
  }

  try {
    assert.deepEqual(await verifyTurnstileToken('challenge-token', 'test-secret', '203.0.113.15'), {
      success: true,
      httpStatus: 200,
      hostname: 'sihleb.co.za',
      action: 'contact',
    })
    assert.equal(request.url, 'https://challenges.cloudflare.com/turnstile/v0/siteverify')
    assert.equal(request.options.method, 'POST')
    assert.equal(request.options.body.get('secret'), 'test-secret')
    assert.equal(request.options.body.get('response'), 'challenge-token')
    assert.equal(request.options.body.get('remoteip'), '203.0.113.15')
  } finally {
    globalThis.fetch = originalFetch
  }
})

test('rejects invalid tokens and fails explicitly when Siteverify is unavailable', async () => {
  const originalFetch = globalThis.fetch
  try {
    globalThis.fetch = async () => Response.json({
      success: false,
      'error-codes': ['invalid-input-response'],
    })
    assert.deepEqual(await verifyTurnstileToken('expired-token', 'test-secret', null), {
      success: false,
      httpStatus: 200,
      errorCodes: ['invalid-input-response'],
    })

    globalThis.fetch = async () => { throw new Error('network unavailable') }
    await assert.rejects(
      verifyTurnstileToken('challenge-token', 'test-secret', null),
      TurnstileVerificationUnavailableError,
    )
  } finally {
    globalThis.fetch = originalFetch
  }
})
