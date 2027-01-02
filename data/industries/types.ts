export const industryHubSlugs = [
  'solar-energy',
  'travel-tourism',
  'manufacturing',
  'mining-services',
  'beauty-wellness',
  'technology-ict',
] as const

export type IndustryHubSlug = (typeof industryHubSlugs)[number]
export type IndustryWave = 1 | 2 | 3 | 4 | 5

export type IndustryQuoteField = {
  name: string
  label: string
  placeholder: string
  type: 'text' | 'tel' | 'email'
}

export type IndustryFAQ = {
  question: string
  answer: string
}

export type VerifiedIndustryProject =
  | 'Spot Inverter Repairs'
  | 'Eclipse Power Energy'
  | 'Travel Class SA'
  | 'Armstrong SVT'
  | 'Siko Mining Services'
  | 'Lolly Beauty Bar'
  | 'NMAS Innovations'

export interface IndustryEntry {
  slug: string
  name: string
  hubSlug: IndustryHubSlug
  wave: IndustryWave
  indexed: boolean
  targetKeyword: string
  metaTitle: string
  metaDescription: string
  h1: string
  risks: [string, string, string]
  fixes: [string, string, string]
  quoteFields: [
    IndustryQuoteField,
    IndustryQuoteField,
    IndustryQuoteField,
    IndustryQuoteField,
  ]
  saContext: string
  saContextSource: string
  relatedSlugs: [string, string, string, string]
  faqs: [IndustryFAQ, IndustryFAQ, IndustryFAQ, IndustryFAQ]
  clientProject?: {
    name: VerifiedIndustryProject
    internal: boolean
  }
  lastModified: string
}
