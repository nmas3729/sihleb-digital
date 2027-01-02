export type EstimatorPath = 'managed' | 'once-off' | 'custom' | 'unsure'

export const estimatorManagedPlans = {
  Express: { monthly: 450, deposit: 450, label: 'Express — R450/month' },
  Essential: { monthly: 950, deposit: 950, label: 'Essential — R950/month' },
  Launch: { monthly: null, deposit: null, label: 'Launch — Monthly plan available' },
  Growth: { monthly: null, deposit: null, label: 'Growth — Monthly plan available' },
  Signature: { monthly: null, deposit: null, label: 'Signature — Custom managed plan' },
} as const

export const onceOffWebsitePackages = [
  { name: 'Essential', price: 'R8,890', numericPrice: 8890, scope: 'Core offer & enquiry capture', summary: 'A clear, custom-built online presence that explains your core offer, builds trust, and routes enquiries straight to phone, email, or WhatsApp.', features: ['Design built around your services and buyers, not a bought template', 'Easy to read and tap on phones, tablets, and desktops', 'One-tap WhatsApp and email buttons so buyers reach you fast', 'Optional quote form that emails enquiries straight to your inbox'] },
  { name: 'Launch', price: 'R14,780', numericPrice: 14780, scope: 'Dedicated multi-service structure', summary: 'Dedicated service positioning and structured quote or enquiry capture so buyers understand every offering and take action faster.', features: ['Dedicated layouts shaped around what each service needs to explain', 'Clean structure and headings so Google understands what you offer', 'Built-in enquiry form that sends structured leads straight to your inbox', 'Pre-filled WhatsApp buttons that start enquiries with the service selected'] },
  { name: 'Growth', price: 'R18,500', numericPrice: 18500, scope: 'Structured quote/booking intake', summary: 'Expanded service architecture, lead qualification flows, and connected enquiry handling built for multi-service teams.', features: ['Clear page flow that guides visitors toward requesting a quote or booking', 'Tracking that shows where enquiries come from and which pages drive leads', 'Fast-loading pages tuned for mobile visitors and everyday connections', 'Multi-step quote and enquiry forms that send full job details straight to your inbox'] },
  { name: 'Signature', price: 'R32,000+', numericPrice: 32000, scope: 'Connected CRM/quoting/invoicing automation', summary: 'Bespoke web presence paired with connected CRM, quoting, invoicing, booking, or workflow automation scoped around your operations.', features: ['Customer journeys mapped around how your buyers compare options and order', 'Reusable layouts and styles so new services match cleanly as you expand', 'Online ordering or direct links to your CRM, quoting, invoicing, or booking tools', 'Priority technical support with faster response times during business hours'] },
] as const

export const onceOffBudgetOptions = ['Below R8,890', 'R8,890–R14,779', 'R14,780–R18,499', 'R18,500–R31,999', 'R32,000+', 'Not sure yet'] as const
export const customBudgetOptions = ['Below R20,000', 'R20,000–R34,999', 'R35,000–R59,999', 'R60,000–R99,999', 'R100,000 or more', 'Not sure yet'] as const

export const estimatorDisclaimers = {
  general: 'This is an initial estimate, not a final quotation or contractual offer. Final pricing, inclusions, delivery requirements, third-party costs and any additional charges will be confirmed by SihleB after reviewing your requirements and agreeing on the project scope.',
  managed: 'Your monthly amount is based on the selected managed plan. Final plan suitability and any additional requirements will be confirmed by SihleB before activation.',
  custom: 'Your project meets our minimum custom-systems investment threshold. The estimated project range will be established after reviewing your requirements.',
  onceOff: 'Once-off payment schedule: 30% deposit to confirm scope and start design and development; 40% milestone payment on review of the working staging build; 30% final balance prior to live launch and handover.',
} as const
