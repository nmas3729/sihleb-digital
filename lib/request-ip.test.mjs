import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ContactConfigurationError, shouldTrustCloudflareProxy } from './contact-env.ts'
import { getClientIp } from './contact-security.ts'
import { getVisitorIp } from './request-ip.ts'

function withProxySetting(value, callback) {
  const original = process.env.TRUST_CLOUDFLARE_PROXY
  if (value === undefined) delete process.env.TRUST_CLOUDFLARE_PROXY
  else process.env.TRUST_CLOUDFLARE_PROXY = value
  try {
    return callback()
  } finally {
    if (original === undefined) delete process.env.TRUST_CLOUDFLARE_PROXY
    else process.env.TRUST_CLOUDFLARE_PROXY = original
  }
}

test('does not trust any client-provided proxy IP header without explicit Cloudflare opt-in', () => {
  withProxySetting(undefined, () => {
    for (const headers of [
      { 'cf-connecting-ip': '203.0.113.15' },
      { 'x-forwarded-for': '198.51.100.20, 203.0.113.15' },
      { 'x-real-ip': '192.0.2.9' },
      {
        'cf-connecting-ip': '203.0.113.15',
        'x-forwarded-for': '198.51.100.20',
        'x-real-ip': '192.0.2.9',
      },
    ]) {
      assert.equal(getClientIp(new Request('https://sihleb.co.za', { headers })), null)
    }
  })
})

test('trusts only a valid single Cloudflare-sanitised IP when explicitly enabled', () => {
  withProxySetting('true', () => {
    const request = new Request('https://sihleb.co.za', {
      headers: {
        'cf-connecting-ip': ' 203.0.113.15 ',
        'x-forwarded-for': '198.51.100.20',
        'x-real-ip': '192.0.2.9',
      },
    })
    assert.equal(getClientIp(request), '203.0.113.15')

    for (const candidate of ['', 'invalid', '203.0.113.15, 198.51.100.20']) {
      const malformed = new Request('https://sihleb.co.za', {
        headers: {
          'cf-connecting-ip': candidate,
          'x-forwarded-for': '198.51.100.20',
          'x-real-ip': '192.0.2.9',
        },
      })
      assert.equal(getClientIp(malformed), null)
    }
  })
})

test('proxy trust configuration accepts only explicit true or false', () => {
  withProxySetting(undefined, () => assert.equal(shouldTrustCloudflareProxy(), false))
  withProxySetting('false', () => assert.equal(shouldTrustCloudflareProxy(), false))
  withProxySetting('true', () => assert.equal(shouldTrustCloudflareProxy(), true))
  withProxySetting('TRUE', () => assert.throws(shouldTrustCloudflareProxy, ContactConfigurationError))
  withProxySetting('1', () => assert.throws(shouldTrustCloudflareProxy, ContactConfigurationError))
})

test('header parsing rejects empty, malformed and multi-value addresses', () => {
  for (const candidate of ['', 'invalid', '198.51.100.1, 203.0.113.1', '[2001:db8::1]']) {
    assert.equal(getVisitorIp(new Headers({ 'cf-connecting-ip': candidate }), true), null)
  }
  assert.equal(getVisitorIp(new Headers({ 'cf-connecting-ip': '2001:db8::1' }), true), '2001:db8::1')
  assert.equal(getVisitorIp(new Headers({ 'cf-connecting-ip': '203.0.113.15' }), false), null)
})
