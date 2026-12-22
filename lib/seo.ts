import type { Metadata } from 'next'

export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://sihleb.co.za').origin
export const SITE_NAME = 'SihleB Digital Studio'
export const DEFAULT_DESCRIPTION = 'SihleB Digital Studio designs business websites, online stores and web applications, with hosting and support. Based in Gauteng, serving South Africa remotely.'
export const SOCIAL_IMAGE_PATH = '/opengraph-image'

export const staticPageMetadata = {
  about: {
    title: 'About the Web Design Studio',
    description: 'Meet SihleB Digital Studio, a Gauteng-based web design and development studio working remotely with businesses throughout South Africa.',
  },
  services: {
    title: 'Website Services in South Africa',
    description: 'Explore website design, development, e-commerce, hosting, maintenance and business email services for South African businesses.',
  },
  work: {
    title: 'Website Portfolio and Projects',
    description: 'See selected SihleB client projects and clearly labelled concept work across website design, development and e-commerce.',
  },
  pricing: {
    title: 'Website Pricing in South Africa',
    description: 'Compare SihleB website packages, starting prices and included scope for South African business website projects.',
  },
  express: {
    title: 'Fixed-Scope Landing Page',
    description: 'See the fixed-scope SihleB Express landing page, its R4,200 once-off option, monthly plan and included deliverables.',
  },
  contact: {
    title: 'Contact the Studio',
    description: 'Start a website project conversation with SihleB Digital Studio. Share your requirements and receive a reply within one business day.',
  },
  faq: {
    title: 'Website Pricing, Hosting and Support FAQs',
    description: 'Find clear answers about SihleB website pricing, project timelines, hosting, maintenance and remote service across South Africa.',
  },
  insights: {
    title: 'Website Design and SEO Insights',
    description: 'Practical articles on website planning, search foundations, pricing, launch timelines and hosting for South African businesses.',
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    description: 'Read how SihleB Digital Studio describes personal information handling, privacy rights and service providers.',
  },
  terms: {
    title: 'Terms of Service',
    description: 'Review SihleB Digital Studio project, pricing, hosting and service terms for website work in South Africa.',
  },
  'cookie-policy': {
    title: 'Cookie Policy',
    description: 'Read about essential storage, optional analytics and security checks described in the SihleB website policy.',
  },
  'web-design-south-africa': {
    title: 'Web Design in South Africa',
    description: 'Website design and development for South African businesses, with remote support from SihleB Digital Studio.',
  },
  'web-design-ekurhuleni': {
    title: 'Web Design in Ekurhuleni',
    description: 'Remote website design and development support for businesses in Ekurhuleni, Gauteng and South Africa.',
  },
  'web-design-johannesburg': {
    title: 'Web Design in Johannesburg',
    description: 'Remote website design and development support for businesses in Johannesburg and across South Africa.',
  },
  'web-design-pretoria': {
    title: 'Web Design in Pretoria',
    description: 'Remote website design and development support for businesses in Pretoria and across South Africa.',
  },
  'web-design-cape-town': {
    title: 'Web Design in Cape Town',
    description: 'Remote website design and development support for businesses in Cape Town and across South Africa.',
  },
  'web-design-durban': {
    title: 'Web Design in Durban',
    description: 'Remote website design and development support for businesses in Durban and across South Africa.',
  },
  'web-design-gqeberha': {
    title: 'Web Design in Gqeberha',
    description: 'Remote website design and development support for businesses in Gqeberha and across South Africa.',
  },
  'web-design-bloemfontein': {
    title: 'Web Design in Bloemfontein',
    description: 'Remote website design and development support for businesses in Bloemfontein and across South Africa.',
  },
  'web-development-johannesburg': {
    title: 'Web Development in Johannesburg',
    description: 'Responsive web development and practical integrations for Johannesburg businesses working remotely with SihleB.',
  },
  'ecommerce-website-design-south-africa': {
    title: 'E-commerce Website Design in South Africa',
    description: 'E-commerce website planning and development for South African retailers and growing online stores.',
  },
  'website-hosting-south-africa': {
    title: 'Website Hosting in South Africa',
    description: 'Managed website hosting, SSL, daily backups and practical support for South African business websites.',
  },
  'website-maintenance': {
    title: 'Website Maintenance and Support',
    description: 'Ongoing website maintenance and support for South African businesses, with scope agreed before work begins.',
  },
  'seo-web-design': {
    title: 'SEO and Website Optimisation',
    description: 'Technical SEO foundations and website optimisation for clearer structure, performance and search readiness.',
  },
  'custom-software-south-africa': {
    title: 'Custom Software in South Africa',
    description: 'Custom software and web application planning for South African teams with specialist workflow requirements.',
  },
  'free-website-audit': {
    title: 'Website Check Status',
    description: 'Website check status and practical project information for South African businesses considering a website review.',
  },
} as const

export type StaticPageSlug = keyof typeof staticPageMetadata

export function canonicalUrl(path: string) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  return normalizedPath === '/' ? SITE_URL : new URL(normalizedPath, SITE_URL).toString()
}

export function createPageMetadata({
  title,
  description,
  path,
  indexable = true,
  openGraphType = 'website',
  publishedTime,
}: {
  title: string
  description: string
  path: string
  indexable?: boolean
  openGraphType?: 'website' | 'article'
  publishedTime?: string
}): Metadata {
  const canonical = canonicalUrl(path)
  const image = canonicalUrl(SOCIAL_IMAGE_PATH)
  const brandedTitle = `${title} | SihleB`
  const openGraph = openGraphType === 'article'
    ? {
        title: brandedTitle,
        description,
        type: 'article' as const,
        url: canonical,
        siteName: SITE_NAME,
        locale: 'en_ZA',
        publishedTime,
        images: [{ url: image, width: 1200, height: 630, alt: `${SITE_NAME} — website design and development` }],
      }
    : {
        title: brandedTitle,
        description,
        type: 'website' as const,
        url: canonical,
        siteName: SITE_NAME,
        locale: 'en_ZA',
        images: [{ url: image, width: 1200, height: 630, alt: `${SITE_NAME} — website design and development` }],
      }

  return {
    title: brandedTitle,
    description,
    alternates: { canonical },
    openGraph,
    twitter: {
      card: 'summary_large_image',
      title: brandedTitle,
      description,
      images: [image],
    },
    ...(indexable ? {} : { robots: { index: false, follow: true } }),
  }
}

export const serviceAreasBySlug: Record<string, string[]> = {
  'web-design-south-africa': ['South Africa'],
  'web-design-ekurhuleni': ['Ekurhuleni', 'Gauteng', 'South Africa'],
  'web-design-johannesburg': ['Johannesburg', 'Gauteng', 'South Africa'],
  'web-design-pretoria': ['Pretoria', 'City of Tshwane', 'Gauteng', 'South Africa'],
  'web-design-cape-town': ['Cape Town', 'South Africa'],
  'web-design-durban': ['Durban', 'eThekwini', 'South Africa'],
  'web-design-gqeberha': ['Gqeberha', 'Nelson Mandela Bay', 'South Africa'],
  'web-design-bloemfontein': ['Bloemfontein', 'Mangaung', 'South Africa'],
  'web-development-johannesburg': ['Johannesburg', 'Gauteng', 'South Africa'],
  'ecommerce-website-design-south-africa': ['South Africa'],
  'website-hosting-south-africa': ['South Africa'],
  'website-maintenance': ['South Africa'],
  'seo-web-design': ['South Africa'],
  'custom-software-south-africa': ['South Africa'],
}

const serviceTypesBySlug: Record<string, string> = {
  'web-design-south-africa': 'Website design and development',
  'web-design-ekurhuleni': 'Website design and development',
  'web-design-johannesburg': 'Website design and development',
  'web-design-pretoria': 'Website design and development',
  'web-design-cape-town': 'Website design and development',
  'web-design-durban': 'Website design and development',
  'web-design-gqeberha': 'Website design and development',
  'web-design-bloemfontein': 'Website design and development',
  'web-development-johannesburg': 'Website development',
  'ecommerce-website-design-south-africa': 'E-commerce website development',
  'website-hosting-south-africa': 'Managed website hosting',
  'website-maintenance': 'Website maintenance and support',
  'seo-web-design': 'Technical SEO and website optimisation',
  'custom-software-south-africa': 'Custom software and web application development',
}

export function createServiceStructuredData({
  slug,
  title,
  description,
}: {
  slug: string
  title: string
  description: string
}) {
  const serviceType = serviceTypesBySlug[slug]
  if (!serviceType) return null

  const path = `/${slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonicalUrl(path)}#service`,
    name: title,
    serviceType,
    description,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: serviceAreasBySlug[slug] ?? ['South Africa'],
  }
}

export function createBreadcrumbStructuredData(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  }
}

export function createArticleStructuredData({
  title,
  description,
  slug,
  datePublished,
  category,
}: {
  title: string
  description: string
  slug: string
  datePublished: string
  category: string
}) {
  const url = canonicalUrl(`/insights/${slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished,
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: { '@id': `${SITE_URL}/#organization` },
    articleSection: category,
    inLanguage: 'en-ZA',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    url,
    image: canonicalUrl(SOCIAL_IMAGE_PATH),
  }
}

export const globalStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: 'NMAS INNOVATIONS (Pty) Ltd',
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'South African company registration number',
        value: '2023/727067/07',
      },
      url: SITE_URL,
      description: DEFAULT_DESCRIPTION,
      foundingDate: '2023',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'en-ZA',
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ],
}
