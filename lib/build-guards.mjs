export function assertTurnstileSiteKeyForBuild({ nodeEnv, phase, siteKey }) {
  if (nodeEnv !== 'production' || phase !== 'phase-production-build') return
  if (typeof siteKey === 'string' && siteKey.trim() !== '') return

  throw new Error('Production builds require a non-empty NEXT_PUBLIC_TURNSTILE_SITE_KEY.')
}
