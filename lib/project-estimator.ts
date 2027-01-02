import {
  customBudgetOptions,
  onceOffBudgetOptions,
  pricingData,
} from '../data/pricing.ts'

export type EstimatorPath = 'managed' | 'once-off' | 'custom' | 'unsure'

const [expressPlan, essentialPlan] = pricingData.managed.plans

export const estimatorManagedPlans = {
  Express: {
    monthly: expressPlan.amount,
    deposit: expressPlan.amount,
    label: expressPlan.priceLabel,
  },
  Essential: {
    monthly: essentialPlan.amount,
    deposit: essentialPlan.amount,
    label: essentialPlan.priceLabel,
  },
  Launch: { monthly: null, deposit: null, label: 'Launch — Monthly plan available' },
  Growth: { monthly: null, deposit: null, label: 'Growth — Monthly plan available' },
  Signature: {
    monthly: null,
    deposit: null,
    label: 'Signature — Custom managed plan',
  },
} as const

export const onceOffWebsitePackages = pricingData.onceOff.packages
export { customBudgetOptions, onceOffBudgetOptions }

export const estimatorDisclaimers = {
  general:
    'This is an initial estimate, not a final quotation or contractual offer. Final pricing, inclusions, delivery requirements, third-party costs and any additional charges will be confirmed by SihleB after reviewing your requirements and agreeing on the project scope.',
  managed:
    'Your monthly amount is based on the selected managed plan. Final plan suitability and any additional requirements will be confirmed by SihleB before activation.',
  custom:
    'Your project meets our minimum custom-systems investment threshold. The estimated project range will be established after reviewing your requirements.',
  onceOff: pricingData.onceOff.paymentSchedule,
} as const
