import { pricingData } from '../data/pricing.ts'

export const managedPlanOptions = [
  { value: 'Express', label: pricingData.managed.plans[0].priceLabel },
  { value: 'Essential', label: pricingData.managed.plans[1].priceLabel },
  { value: 'Launch', label: 'Launch — Monthly plan available' },
  { value: 'Growth', label: 'Growth — Monthly plan available' },
  { value: 'Signature', label: 'Signature — Custom managed plan' },
] as const
