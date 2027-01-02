export const pricingData = {
  managed: {
    plans: [
      {
        name: 'Express',
        amount: 450,
        amountLabel: 'R450',
        monthlyLabel: 'R450/month',
        priceLabel: 'Express — R450/month',
        scope: 'Fixed single-page in-house layout',
        turnaround: '1–2 day turnaround once content and payment arrive',
        summary:
          'A fixed-scope, single-page website custom built on SihleB’s in-house layout.',
      },
      {
        name: 'Essential',
        amount: 950,
        amountLabel: 'R950',
        monthlyLabel: 'R950/month',
        priceLabel: 'Essential — R950/month',
        scope: 'Recommended custom multi-page build',
        turnaround: '3–5 day turnaround once content and payment arrive',
        summary:
          'A custom multi-page build with defined monthly improvements and designer access.',
      },
    ],
    additionalPlans: ['Launch', 'Growth', 'Signature'] as const,
    inclusions: [
      'No contracts; cancel anytime.',
      '.co.za domain, managed hosting, business email and SSL while the plan is active.',
      'Daily backups and defined monthly change and support allowances while active.',
      'A refundable one-month commitment deposit is required.',
    ],
  },
  onceOff: {
    packages: [
      {
        name: 'Essential',
        price: 'R8,890',
        numericPrice: 8890,
        scope: 'Core offer & enquiry capture',
        summary:
          'A clear, custom-built online presence that explains your core offer, builds trust, and routes enquiries straight to phone, email, or WhatsApp.',
        features: [
          'Design built around your services and buyers, not a bought template',
          'Easy to read and tap on phones, tablets, and desktops',
          'One-tap WhatsApp and email buttons so buyers reach you fast',
          'Optional quote form that emails enquiries straight to your inbox',
        ],
      },
      {
        name: 'Launch',
        price: 'R14,780',
        numericPrice: 14780,
        scope: 'Dedicated multi-service structure',
        summary:
          'Dedicated service positioning and structured quote or enquiry capture so buyers understand every offering and take action faster.',
        features: [
          'Dedicated layouts shaped around what each service needs to explain',
          'Clean structure and headings so Google understands what you offer',
          'Built-in enquiry form that sends structured leads straight to your inbox',
          'Pre-filled WhatsApp buttons that start enquiries with the service selected',
        ],
      },
      {
        name: 'Growth',
        price: 'R18,500',
        numericPrice: 18500,
        scope: 'Structured quote/booking intake',
        summary:
          'Expanded service architecture, lead qualification flows, and connected enquiry handling built for multi-service teams.',
        features: [
          'Clear page flow that guides visitors toward requesting a quote or booking',
          'Tracking that shows where enquiries come from and which pages drive leads',
          'Fast-loading pages tuned for mobile visitors and everyday connections',
          'Multi-step quote and enquiry forms that send full job details straight to your inbox',
        ],
      },
      {
        name: 'Signature',
        price: 'R32,000+',
        numericPrice: 32000,
        scope: 'Connected CRM/quoting/invoicing automation',
        summary:
          'Bespoke web presence paired with connected CRM, quoting, invoicing, booking, or workflow automation scoped around your operations.',
        features: [
          'Customer journeys mapped around how your buyers compare options and order',
          'Reusable layouts and styles so new services match cleanly as you expand',
          'Online ordering or direct links to your CRM, quoting, invoicing, or booking tools',
          'Priority technical support with faster response times during business hours',
        ],
      },
    ],
    depositPercent: 30,
    stagingPercent: 40,
    launchPercent: 30,
    yearOneHostingMonths: 12,
    domainExtension: '.co.za',
    emailAccounts: 3,
    hostingRenewal: 'R149.99/month',
    mailboxRenewal: 'R35.99 per mailbox/month',
    threeMailboxRenewal: 'R107.97/month',
    domainRenewal: 'Domain renewal is paid by the client.',
    domainRegistration: 'One .co.za domain registration for year one.',
    paymentSchedule:
      'Once-off payment schedule: 30% deposit to confirm scope and start design and development; 40% milestone payment on review of the working staging build; 30% final balance prior to live launch and handover.',
    kickoffScope:
      'Final structure is agreed during kickoff around the services and customer actions your business needs.',
  },
  legacy: {
    standaloneHosting: 'R250/month',
    maintenance: 'R450/month',
    customSystemsMinimum: 'R20,000',
    customSystemsMinimumPlus: 'R20,000+',
    onceOffBelowMinimum: 'Below R8,890',
    customBudgetBands: [
      'Below R20,000',
      'R20,000–R34,999',
      'R35,000–R59,999',
      'R60,000–R99,999',
      'R100,000 or more',
    ],
  },
  disclosures: {
    vat: 'SihleB Digital Studio is not VAT registered; VAT is not added.',
    managedPlanTerms:
      'Managed Website Plans have no contracts and can be cancelled anytime. The .co.za domain, managed hosting, business email, SSL, daily backups, and defined monthly change and support allowances are included while active. A refundable one-month commitment deposit is required.',
    onceOffYearOne:
      'Year one includes 12 months of managed hosting, one .co.za registration, and three business email accounts.',
  },
} as const

export const VAT_DISCLOSURE = pricingData.disclosures.vat

export const managedBudgetOption = 'Managed plan (R450–R950/month)'

export const onceOffBudgetOptions = [
  'Below R8,890',
  'R8,890–R14,779',
  'R14,780–R18,499',
  'R18,500–R31,999',
  'R32,000+',
  'Not sure yet',
] as const

export const contactBudgetOptions = [
  managedBudgetOption,
  'R8,890–R14,779',
  'R14,780–R18,499',
  'R18,500–R31,999',
  'R32,000+',
  'Not sure yet',
] as const

export const customBudgetOptions = [
  ...pricingData.legacy.customBudgetBands,
  'Not sure yet',
] as const

export type ManagedPlanName = (typeof pricingData.managed.plans)[number]['name']
export type OnceOffPackage = (typeof pricingData.onceOff.packages)[number]
