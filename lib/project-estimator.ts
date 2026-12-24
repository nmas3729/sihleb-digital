export type EstimatorPath = 'managed' | 'once-off' | 'custom' | 'unsure'

export const estimatorManagedPlans = {
  Express: { monthly: 450, deposit: 450, label: 'Express — R450/month' },
  Essential: { monthly: 950, deposit: 950, label: 'Essential — R950/month' },
  Launch: { monthly: null, deposit: null, label: 'Launch — Monthly plan available' },
  Growth: { monthly: null, deposit: null, label: 'Growth — Monthly plan available' },
  Signature: { monthly: null, deposit: null, label: 'Signature — Custom managed plan' },
} as const

export const onceOffWebsitePackages = [
  { name: 'Essential', price: 'R7,700', numericPrice: 7700, pages: 'Up to 5 pages', maxPages: 5 },
  { name: 'Launch', price: 'R13,700', numericPrice: 13700, pages: 'Up to 10 pages', maxPages: 10 },
  { name: 'Growth', price: 'R18,500', numericPrice: 18500, pages: 'Up to 20 pages', maxPages: 20 },
  { name: 'Signature', price: 'R32,000+', numericPrice: 32000, pages: 'Scoped per project', maxPages: null },
] as const

export const onceOffBudgetOptions = ['Below R7,700', 'R7,700–R13,699', 'R13,700–R18,499', 'R18,500–R31,999', 'R32,000+', 'Not sure yet'] as const
export const customBudgetOptions = ['Below R20,000', 'R20,000–R34,999', 'R35,000–R59,999', 'R60,000–R99,999', 'R100,000 or more', 'Not sure yet'] as const

export const estimatorDisclaimers = {
  general: 'This is an initial estimate, not a final quotation or contractual offer. Final pricing, inclusions, delivery requirements, third-party costs and any additional charges will be confirmed by SihleB after reviewing your requirements and agreeing on the project scope.',
  managed: 'Your monthly amount is based on the selected managed plan. Final plan suitability and any additional requirements will be confirmed by SihleB before activation.',
  custom: 'Your project meets our minimum custom-systems investment threshold. The estimated project range will be established after reviewing your requirements.',
} as const
