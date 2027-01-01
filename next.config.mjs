import { PHASE_PRODUCTION_BUILD } from 'next/constants.js'
import { assertTurnstileSiteKeyForBuild } from './lib/build-guards.mjs'

/** @type {import('next').NextConfig} */
const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sihleb.co.za')
const canonicalHostname = siteUrl.hostname.replace(/^www\./, '')
const canonicalPort = siteUrl.port ? `:${siteUrl.port}` : ''
const canonicalOrigin = `${siteUrl.protocol}//${canonicalHostname}${canonicalPort}`
const wwwHostname = `www.${canonicalHostname}${canonicalPort}`

const nextConfig = {
  output: 'standalone',
  devIndicators: false,
  experimental: {
    serverActions: {
      bodySizeLimit: '32kb',
    },
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: wwwHostname }],
        destination: `${canonicalOrigin}/:path*`,
        permanent: true,
      },
      {
        source: '/:path*',
        has: [{ type: 'header', key: 'x-forwarded-proto', value: 'http' }],
        destination: `${canonicalOrigin}/:path*`,
        permanent: true,
      },
      {
        source: '/concept-work',
        destination: '/work#concept-directions',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }]
  },
}

const config = (phase) => {
  if (phase === PHASE_PRODUCTION_BUILD) {
    assertTurnstileSiteKeyForBuild({
      nodeEnv: process.env.NODE_ENV,
      phase,
      siteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    })
  }

  return nextConfig
}

export default config
