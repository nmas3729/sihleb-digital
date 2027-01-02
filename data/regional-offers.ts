export type RegionalOffer = {
  slug: string
  country: string
  countryArabic: string
  countryCode: string
  monthlyRate: number
  currency: 'KWD' | 'BHD' | 'OMR' | 'QAR' | 'AED' | 'SAR' | 'JOD'
  areas: {
    en: readonly string[]
    ar: readonly string[]
  }
  onceOffPlans: readonly RegionalOnceOffPlan[]
}

export type RegionalOnceOffPlan = {
  name:
    | 'Essential Once-off'
    | 'Launch Once-off'
    | 'Growth Once-off'
    | 'Signature Once-off'
  price: number | 'Custom scope'
}

export const regionalOfferDescription =
  'We help AC installation and repair businesses get found online and make it easier for customers to request a quote.'

export const regionalOffers = [
  {
    slug: 'kw',
    country: 'Kuwait',
    countryArabic: 'الكويت',
    countryCode: 'KW',
    monthlyRate: 30,
    currency: 'KWD',
    areas: {
      en: ['Kuwait City', 'Hawalli', 'Al Ahmadi', 'Farwaniya'],
      ar: ['مدينة الكويت', 'حولي', 'الأحمدي', 'الفروانية'],
    },
    onceOffPlans: [
      { name: 'Essential Once-off', price: 167 },
      { name: 'Launch Once-off', price: 272 },
      { name: 'Growth Once-off', price: 338 },
      { name: 'Signature Once-off', price: 'Custom scope' },
    ],
  },
  {
    slug: 'bh',
    country: 'Bahrain',
    countryArabic: 'البحرين',
    countryCode: 'BH',
    monthlyRate: 37,
    currency: 'BHD',
    areas: {
      en: ['Manama', 'Muharraq', 'Riffa', 'Isa Town'],
      ar: ['المنامة', 'المحرق', 'الرفاع', 'مدينة عيسى'],
    },
    onceOffPlans: [
      { name: 'Essential Once-off', price: 204 },
      { name: 'Launch Once-off', price: 331 },
      { name: 'Growth Once-off', price: 412 },
      { name: 'Signature Once-off', price: 'Custom scope' },
    ],
  },
  {
    slug: 'om',
    country: 'Oman',
    countryArabic: 'عُمان',
    countryCode: 'OM',
    monthlyRate: 37,
    currency: 'OMR',
    areas: {
      en: ['Muscat', 'Salalah', 'Sohar', 'Nizwa'],
      ar: ['مسقط', 'صلالة', 'صحار', 'نزوى'],
    },
    onceOffPlans: [
      { name: 'Essential Once-off', price: 208 },
      { name: 'Launch Once-off', price: 338 },
      { name: 'Growth Once-off', price: 421 },
      { name: 'Signature Once-off', price: 'Custom scope' },
    ],
  },
  {
    slug: 'qa',
    country: 'Qatar',
    countryArabic: 'قطر',
    countryCode: 'QA',
    monthlyRate: 354,
    currency: 'QAR',
    areas: {
      en: ['Doha', 'Al Rayyan', 'Al Wakrah', 'Lusail'],
      ar: ['الدوحة', 'الريان', 'الوكرة', 'لوسيل'],
    },
    onceOffPlans: [
      { name: 'Essential Once-off', price: 1969 },
      { name: 'Launch Once-off', price: 3204 },
      { name: 'Growth Once-off', price: 3984 },
      { name: 'Signature Once-off', price: 'Custom scope' },
    ],
  },
  {
    slug: 'ae',
    country: 'United Arab Emirates',
    countryArabic: 'الإمارات العربية المتحدة',
    countryCode: 'AE',
    monthlyRate: 357,
    currency: 'AED',
    areas: {
      en: ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman'],
      ar: ['دبي', 'أبوظبي', 'الشارقة', 'عجمان'],
    },
    onceOffPlans: [
      { name: 'Essential Once-off', price: 1985 },
      { name: 'Launch Once-off', price: 3230 },
      { name: 'Growth Once-off', price: 4017 },
      { name: 'Signature Once-off', price: 'Custom scope' },
    ],
  },
  {
    slug: 'sa',
    country: 'Saudi Arabia',
    countryArabic: 'المملكة العربية السعودية',
    countryCode: 'SA',
    monthlyRate: 364,
    currency: 'SAR',
    areas: {
      en: ['Riyadh', 'Jeddah', 'Dammam', 'Makkah'],
      ar: ['الرياض', 'جدة', 'الدمام', 'مكة المكرمة'],
    },
    onceOffPlans: [
      { name: 'Essential Once-off', price: 2026 },
      { name: 'Launch Once-off', price: 3297 },
      { name: 'Growth Once-off', price: 4100 },
      { name: 'Signature Once-off', price: 'Custom scope' },
    ],
  },
  {
    slug: 'jo',
    country: 'Jordan',
    countryArabic: 'الأردن',
    countryCode: 'JO',
    monthlyRate: 45,
    currency: 'JOD',
    areas: {
      en: ['Amman', 'Zarqa', 'Irbid', 'Aqaba'],
      ar: ['عمّان', 'الزرقاء', 'إربد', 'العقبة'],
    },
    onceOffPlans: [
      { name: 'Essential Once-off', price: 384 },
      { name: 'Launch Once-off', price: 625 },
      { name: 'Growth Once-off', price: 777 },
      { name: 'Signature Once-off', price: 'Custom scope' },
    ],
  },
] as const satisfies readonly RegionalOffer[]

export type RegionalOfferRoute = (typeof regionalOffers)[number]

export function findRegionalOffer(slug: string): RegionalOfferRoute | undefined {
  return regionalOffers.find((offer) => offer.slug === slug)
}

export function resolveRegionalPath(pathname: string) {
  const match = pathname.match(/^\/([^/]+)(\/ar)?\/?$/)
  if (!match) return undefined

  const offer = findRegionalOffer(match[1])
  if (!offer) return undefined

  return { offer, locale: match[2] ? 'ar' as const : 'en' as const }
}

export const regionalOfferFaq = {
  question: 'Why do South African domestic rates differ from GCC & Jordan plans?',
  answer:
    'Domestic plans are English-only with a .co.za domain and an upfront deposit. Regional plans include bilingual Arabic (RTL) and English (LTR) pages, a .com domain, pay-after-preview onboarding, and cross-border billing.',
  arabicQuestion: 'لماذا تختلف الأسعار المحلية في جنوب أفريقيا عن خطط دول الخليج والأردن؟',
  arabicAnswer:
    'الخطط المحلية مخصصة لجنوب أفريقيا، وهي باللغة الإنجليزية فقط مع نطاق .co.za ودفعة مقدمة. تشمل الخطط الإقليمية صفحات باللغتين العربية (من اليمين إلى اليسار) والإنجليزية (من اليسار إلى اليمين)، ونطاق .com، والبدء بمعاينة الموقع قبل الدفع، والفوترة عبر الحدود.',
} as const

export const regionalOfferMonthlyTerms = {
  question: 'What are the monthly plan terms?',
  english: [
    "The monthly plan has a minimum term of 3 months, starting when your site is activated with your first payment. After that it continues month to month, and you can cancel with 30 days' notice. If you cancel during the first 3 months, the remaining payments for that period are still due. Payments are made monthly in advance.",
    'When the monthly plan ends, your mailbox and website hosting end with it, so please back up your email before the end date. Your domain can be transferred to you on request once all balances are paid, subject to registrar transfer locks. The website code and design files remain with SihleB Digital Studio.',
  ],
  arabic: [
    'الحد الأدنى للاشتراك الشهري 3 أشهر، تبدأ من تاريخ تفعيل الموقع عند سداد الدفعة الأولى. بعد ذلك يستمر الاشتراك شهرياً، ويمكنك إلغاؤه بإشعار مدته 30 يوماً. في حال الإلغاء خلال الأشهر الثلاثة الأولى، تبقى دفعات المدة المتبقية مستحقة. تُسدد الدفعات شهرياً مقدماً.',
    'عند انتهاء الاشتراك الشهري، يتوقف البريد الإلكتروني واستضافة الموقع، لذا يُرجى أخذ نسخة احتياطية من رسائلك قبل تاريخ الانتهاء. يمكن نقل اسم النطاق (الدومين) إليك عند الطلب بعد سداد جميع المستحقات، مع مراعاة قيود النقل لدى جهة تسجيل النطاق. تبقى ملفات الموقع البرمجية وملفات التصميم ملكاً لاستوديو SihleB Digital Studio.',
  ],
} as const
