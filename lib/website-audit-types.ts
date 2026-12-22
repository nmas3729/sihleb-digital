export type WebsiteAuditGrade = 'Strong' | 'Needs Attention' | 'Critical'
export type WebsiteAuditCheckStatus = 'passed' | 'failed' | 'not_assessed' | 'not_applicable'

export type WebsiteAuditCheck = {
  name: string
  maxPoints: number
  awardedPoints: number
  passed: boolean
  status: WebsiteAuditCheckStatus
  explanation: string
  recommendation: string
}

export type WebsiteAuditCategory = {
  name: string
  maxPoints: number
  awardedPoints: number
  checks: WebsiteAuditCheck[]
}

export type WebsiteAuditPriority = {
  name: string
  maxPoints: number
  explanation: string
  recommendation: string
}

export type WebsiteAuditResult = {
  url: string
  finalUrl: string
  checkedAt: string
  score: number | null
  grade: WebsiteAuditGrade | null
  responseTimeMs: number
  categories: WebsiteAuditCategory[]
  topPriorities: WebsiteAuditPriority[]
}

export type WebsiteAuditErrorCode =
  | 'invalid_request'
  | 'consent_required'
  | 'unsafe_destination'
  | 'rate_limited'
  | 'timeout'
  | 'site_unavailable'
  | 'unsupported_content'
  | 'response_too_large'
  | 'redirect_limit'
  | 'internal_error'

export type WebsiteAuditErrorResponse = {
  error: {
    code: WebsiteAuditErrorCode
    message: string
  }
}

const websiteAuditErrorCodes: WebsiteAuditErrorCode[] = [
  'invalid_request',
  'consent_required',
  'unsafe_destination',
  'rate_limited',
  'timeout',
  'site_unavailable',
  'unsupported_content',
  'response_too_large',
  'redirect_limit',
  'internal_error',
]

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isCheck(value: unknown): value is WebsiteAuditCheck {
  return isRecord(value)
    && typeof value.name === 'string'
    && typeof value.maxPoints === 'number'
    && typeof value.awardedPoints === 'number'
    && typeof value.passed === 'boolean'
    && (value.status === 'passed' || value.status === 'failed' || value.status === 'not_assessed' || value.status === 'not_applicable')
    && typeof value.explanation === 'string'
    && typeof value.recommendation === 'string'
}

export function isWebsiteAuditResult(value: unknown): value is WebsiteAuditResult {
  if (!isRecord(value)) return false
  if (typeof value.url !== 'string' || typeof value.finalUrl !== 'string') return false
  if (typeof value.checkedAt !== 'string' || !Number.isFinite(Date.parse(value.checkedAt))) return false
  if ((value.score !== null && typeof value.score !== 'number') || typeof value.responseTimeMs !== 'number') return false
  if (value.grade !== null && value.grade !== 'Strong' && value.grade !== 'Needs Attention' && value.grade !== 'Critical') return false
  if ((value.score === null) !== (value.grade === null)) return false
  if (!Array.isArray(value.categories) || !Array.isArray(value.topPriorities)) return false

  const categoriesValid = value.categories.every((category) => isRecord(category)
    && typeof category.name === 'string'
    && typeof category.maxPoints === 'number'
    && typeof category.awardedPoints === 'number'
    && Array.isArray(category.checks)
    && category.checks.every(isCheck))
  const prioritiesValid = value.topPriorities.every((priority) => isRecord(priority)
    && typeof priority.name === 'string'
    && typeof priority.maxPoints === 'number'
    && typeof priority.explanation === 'string'
    && typeof priority.recommendation === 'string')

  return categoriesValid && prioritiesValid
}

export function isWebsiteAuditErrorResponse(value: unknown): value is WebsiteAuditErrorResponse {
  if (!isRecord(value) || !isRecord(value.error)) return false
  const error = value.error
  return websiteAuditErrorCodes.some((code) => code === error.code)
    && typeof error.message === 'string'
}
