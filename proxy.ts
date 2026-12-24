import { NextResponse, type NextRequest } from 'next/server'
import { DEFAULT_SITE_URL } from '@/lib/env'

const productionHostname = new URL(DEFAULT_SITE_URL).hostname

export function proxy(request: NextRequest) {
  const requestHostname = (
    request.headers.get('host') ??
    request.headers.get('x-forwarded-host') ??
    request.nextUrl.hostname
  )
    .split(',')[0]
    .trim()
    .replace(/:\d+$/, '')
    .toLowerCase()

  if (requestHostname === productionHostname) {
    return NextResponse.next()
  }

  const response = NextResponse.next()
  response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|robots.txt|sitemap.xml).*)'],
}
