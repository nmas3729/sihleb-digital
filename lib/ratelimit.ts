import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

export type FormRateLimitType = 'contact' | 'express'

type LimiterCache = {
  url: string
  token: string
  contact: Ratelimit
  express: Ratelimit
}

export class RateLimitUnavailableError extends Error {
  constructor() {
    super('The enquiry rate limiter is unavailable.')
    this.name = 'RateLimitUnavailableError'
  }
}

let limiterCache: LimiterCache | undefined

function createLimiterCache(url: string, token: string): LimiterCache {
  const redis = new Redis({ url, token })
  return {
    url,
    token,
    contact: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, '1 h'),
      prefix: 'rl:contact',
      analytics: false,
      timeout: 0,
    }),
    express: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(3, '1 h'),
      prefix: 'rl:express',
      analytics: false,
      timeout: 0,
    }),
  }
}

export async function checkEnquiryRateLimit(formType: FormRateLimitType, ipAddress: string | null) {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim()
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim()
  if (!url || !token) throw new RateLimitUnavailableError()

  let parsedUrl: URL
  try {
    parsedUrl = new URL(url)
  } catch {
    throw new RateLimitUnavailableError()
  }
  if (parsedUrl.protocol !== 'https:' || parsedUrl.username || parsedUrl.password) {
    throw new RateLimitUnavailableError()
  }

  try {
    if (!limiterCache || limiterCache.url !== url || limiterCache.token !== token) {
      limiterCache = createLimiterCache(url, token)
    }

    const limiter = formType === 'contact' ? limiterCache.contact : limiterCache.express
    const result = await limiter.limit(ipAddress ?? 'unknown')
    return { success: result.success, resetAt: result.reset }
  } catch {
    throw new RateLimitUnavailableError()
  }
}
