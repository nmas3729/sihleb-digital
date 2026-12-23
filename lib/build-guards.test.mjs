import assert from 'node:assert/strict'
import { test } from 'node:test'
import { assertTurnstileSiteKeyForBuild } from './build-guards.mjs'

const productionBuild = {
  nodeEnv: 'production',
  phase: 'phase-production-build',
}

test('requires a nonblank Turnstile site key only for production builds', () => {
  for (const siteKey of [undefined, '', ' \t\n ']) {
    assert.throws(
      () => assertTurnstileSiteKeyForBuild({ ...productionBuild, siteKey }),
      /NEXT_PUBLIC_TURNSTILE_SITE_KEY/,
    )
  }

  assert.doesNotThrow(() => assertTurnstileSiteKeyForBuild({
    ...productionBuild,
    siteKey: 'configured',
  }))
  assert.doesNotThrow(() => assertTurnstileSiteKeyForBuild({
    ...productionBuild,
    nodeEnv: 'development',
    siteKey: '',
  }))
  assert.doesNotThrow(() => assertTurnstileSiteKeyForBuild({
    ...productionBuild,
    phase: 'phase-test',
    siteKey: '',
  }))
})
