import type { Metadata } from 'next'
import { pricingData } from '@/data/pricing'

import { DEFAULT_SITE_URL } from './env'

export const SITE_URL = DEFAULT_SITE_URL

export const SITE_NAME = 'SihleB Digital Studio'
export const DEFAULT_DESCRIPTION = 'SihleB Digital Studio helps established businesses solve practical digital and operational problems through custom solutions, automation, managed hosting and ongoing support.'
export const SOCIAL_IMAGE_PATH = '/opengraph-image'

export const staticPageMetadata = {
  about: {
    title: 'About the Digital Solutions Partner',
    description: 'Meet SihleB Digital Studio, a Gauteng-based web design and development studio working remotely with businesses throughout South Africa.',
  },
  services: {
    title: 'Digital Solutions and Support in South Africa',
    description: 'Explore custom development, automation, customer interaction, e-commerce, hosting and ongoing support for South African businesses.',
  },
  work: {
    title: 'Website Portfolio and Projects',
    description: 'See selected SihleB client projects and clearly labelled concept work across website design, development and e-commerce.',
  },
  pricing: {
    title: 'Digital Solutions and Pricing in South Africa',
    description: 'Compare managed website plans, once-off website packages and separately scoped custom business systems and automation.',
  },
  express: {
    title: 'Express and Essential Managed Plans',
    description: `Compare ${pricingData.managed.plans[0].priceLabel} and ${pricingData.managed.plans[1].priceLabel} managed website plans, including hosting, Website Care and ongoing support.`,
  },
  contact: {
    title: 'Tell Us What Is Slowing Your Business Down',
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
  'service-areas': {
    title: 'Website Design Service Areas in South Africa',
    description: 'Explore SihleB Digital Studio remote website design coverage across all nine South African provinces and selected cities.',
  },
  'web-design-south-africa': {
    title: 'Web Design in South Africa',
    description: 'Website design and development for South African businesses, with remote support from SihleB Digital Studio.',
  },
  'web-design-gauteng': {
    title: 'Website Design in Gauteng',
    description: 'Remote website design and development for Gauteng businesses, including Johannesburg, Pretoria and Ekurhuleni.',
  },
  'web-design-limpopo': {
    title: 'Website Design in Limpopo',
    description: 'Remote website design and development for businesses serving Polokwane, Tzaneen, Makhado and other parts of Limpopo.',
  },
  'web-design-mpumalanga': {
    title: 'Website Design in Mpumalanga',
    description: 'Remote website design and development for businesses in Mbombela, eMalahleni, Middelburg, Secunda and Mpumalanga.',
  },
  'web-design-northern-cape': {
    title: 'Website Design in the Northern Cape',
    description: 'Remote website design and development for businesses serving Kimberley, Upington, Kathu and the Northern Cape.',
  },
  'web-design-north-west': {
    title: 'Website Design in North West',
    description: 'Remote website design and development for businesses in Rustenburg, Mahikeng, Potchefstroom, Klerksdorp and North West.',
  },
  'web-design-western-cape': {
    title: 'Website Design in the Western Cape',
    description: 'Remote website design and development for businesses in Cape Town, Stellenbosch, George and across the Western Cape.',
  },
  'web-design-kwazulu-natal': {
    title: 'Website Design in KwaZulu-Natal',
    description: 'Remote website design and development for businesses in Durban, Pietermaritzburg, Richards Bay and KwaZulu-Natal.',
  },
  'web-design-free-state': {
    title: 'Website Design in the Free State',
    description: 'Remote website design and development for businesses in Bloemfontein, Welkom, Bethlehem and across the Free State.',
  },
  'web-design-eastern-cape': {
    title: 'Website Design in the Eastern Cape',
    description: 'Remote website design and development for businesses in Gqeberha, East London, Mthatha and the Eastern Cape.',
  },
  'web-design-ekurhuleni': {
    title: 'Website Design in Ekurhuleni',
    description: 'Remote website design and development for Ekurhuleni businesses, with clear project scope and online reviews.',
  },
  'web-design-johannesburg': {
    title: 'Website Design in Johannesburg',
    description: 'Custom website design and development for Johannesburg businesses, delivered remotely with an agreed scope.',
  },
  'web-design-pretoria': {
    title: 'Website Design in Pretoria',
    description: 'Remote website design and development for Pretoria and Tshwane businesses, scoped to real project requirements.',
  },
  'web-design-cape-town': {
    title: 'Website Design in Cape Town',
    description: 'Remote website design and development for Cape Town businesses, with online project reviews and agreed scope.',
  },
  'web-design-durban': {
    title: 'Website Design in Durban',
    description: 'Remote website design and development for Durban and eThekwini businesses, planned around agreed requirements.',
  },
  'web-design-gqeberha': {
    title: 'Website Design in Gqeberha',
    description: 'Remote website design and development for Gqeberha and Nelson Mandela Bay businesses.',
  },
  'web-design-bloemfontein': {
    title: 'Website Design in Bloemfontein',
    description: 'Remote website design and development for Bloemfontein and Mangaung businesses.',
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

export function createRegionalPageMetadata({
  slug,
  countryCode,
  locale,
  title,
  description,
}: {
  slug: string
  countryCode: string
  locale: 'en' | 'ar'
  title: string
  description: string
}): Metadata {
  const canonical = canonicalUrl(locale === 'ar' ? `/${slug}/ar` : `/${slug}`)
  const metadata = createPageMetadata({
    title,
    description,
    path: locale === 'ar' ? `/${slug}/ar` : `/${slug}`,
  })

  return {
    ...metadata,
    alternates: {
      canonical,
      languages: {
        [`en-${countryCode}`]: canonicalUrl(`/${slug}`),
        [`ar-${countryCode}`]: canonicalUrl(`/${slug}/ar`),
      },
    },
    openGraph: {
      ...metadata.openGraph,
      locale: `${locale}_${countryCode}`,
    },
  }
}

export const serviceAreasBySlug: Record<string, string[]> = {
  'web-design-south-africa': ['South Africa'],
  'web-design-gauteng': ['Gauteng', 'South Africa'],
  'web-design-limpopo': ['Limpopo', 'South Africa'],
  'web-design-mpumalanga': ['Mpumalanga', 'South Africa'],
  'web-design-northern-cape': ['Northern Cape', 'South Africa'],
  'web-design-north-west': ['North West', 'South Africa'],
  'web-design-western-cape': ['Western Cape', 'South Africa'],
  'web-design-kwazulu-natal': ['KwaZulu-Natal', 'South Africa'],
  'web-design-free-state': ['Free State', 'South Africa'],
  'web-design-eastern-cape': ['Eastern Cape', 'South Africa'],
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
  'web-design-gauteng': 'Website design and development',
  'web-design-limpopo': 'Website design and development',
  'web-design-mpumalanga': 'Website design and development',
  'web-design-northern-cape': 'Website design and development',
  'web-design-north-west': 'Website design and development',
  'web-design-western-cape': 'Website design and development',
  'web-design-kwazulu-natal': 'Website design and development',
  'web-design-free-state': 'Website design and development',
  'web-design-eastern-cape': 'Website design and development',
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
  'industries/solar-energy': 'Website design and development for solar and energy businesses',
  'industries/travel-tourism': 'Website design and development for travel and tourism businesses',
  'industries/manufacturing': 'Website design and development for manufacturing businesses',
  'industries/mining-services': 'Website design and development for mining services businesses',
  'industries/beauty-wellness': 'Website design and development for beauty and wellness businesses',
  'industries/technology-ict': 'Website design and development for technology and ICT businesses',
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
      description: `${SITE_NAME} is a division of NMAS Innovations (Pty) Ltd. ${DEFAULT_DESCRIPTION}`,
      parentOrganization: { '@id': `${SITE_URL}/#nmas-innovations` },
      url: SITE_URL,
      telephone: '+27 71 466 4935',
      areaServed: [
        { '@type': 'State', name: 'Gauteng' },
        { '@type': 'Country', name: 'South Africa' },
      ],
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#nmas-innovations`,
      name: 'NMAS Innovations (Pty) Ltd',
      legalName: 'NMAS Innovations (Pty) Ltd',
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'South African company registration number',
        value: '2023/727067/07',
      },
      url: 'https://nmas.co.za/',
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
