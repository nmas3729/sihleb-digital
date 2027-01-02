import type { Metadata } from 'next'
import { AboutPage, ContactPage, ExpressPage, FAQPage, InsightsPage, LegalPage, PricingPage, ResourcePage, ServicesPage, WorkPage } from '@/components/marketing-pages'
import { localResources } from '@/lib/site-content'
import { serviceAreaPagesBySlug } from '@/lib/seo-pages'
import { ServiceAreasIndexPage, ServiceAreaPage } from '@/components/seo-pages'
import { RegionalOfferPage } from '@/components/regional-offer-page'
import {
  findRegionalOffer,
  regionalOfferDescription,
  regionalOffers,
} from '@/data/regional-offers'
import { createPageMetadata, createRegionalPageMetadata, staticPageMetadata, type StaticPageSlug } from '@/lib/seo'

type PageProps = {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ service?: string | string[]; package?: string | string[] }>
}

function firstQueryValue(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : undefined
}

export async function generateStaticParams() {
  return [...new Set([
    ...Object.keys(staticPageMetadata),
    ...Object.keys(localResources),
    ...Object.keys(serviceAreaPagesBySlug),
    ...regionalOffers.map(({ slug }) => slug),
  ])].map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const regionalOffer = findRegionalOffer(slug)
  if (regionalOffer) {
    return createRegionalPageMetadata({
      slug,
      countryCode: regionalOffer.countryCode,
      locale: 'en',
      title: `AC Installation and Repair Websites in ${regionalOffer.country}`,
      description: regionalOfferDescription,
    })
  }

  const staticPage = staticPageMetadata[slug as StaticPageSlug]
  if (staticPage) return createPageMetadata({ ...staticPage, path: `/${slug}` })
  if (!localResources[slug]) return { title: 'Page Not Found | SihleB', robots: { index: false, follow: false } }
  return createPageMetadata({ ...staticPageMetadata[slug as StaticPageSlug] ?? {
    title: localResources[slug].title,
    description: localResources[slug].description,
  }, path: `/${slug}` })
}

export default async function StudioPage({ params, searchParams }: PageProps) {
  const { slug } = await params
  const regionalOffer = findRegionalOffer(slug)
  if (regionalOffer) return <RegionalOfferPage offer={regionalOffer} locale="en" />

  switch (slug) {
    case 'about': return <AboutPage />
    case 'services': return <ServicesPage />
    case 'work': return <WorkPage />
    case 'pricing': return <PricingPage />
    case 'express': return <ExpressPage />
    case 'contact': {
      const query = await searchParams
      return <ContactPage service={firstQueryValue(query.service)} packageName={firstQueryValue(query.package)} />
    }
    case 'faq': return <FAQPage />
    case 'insights': return <InsightsPage />
    case 'service-areas': return <ServiceAreasIndexPage />
    case 'privacy-policy':
    case 'terms':
    case 'cookie-policy': return <LegalPage page={slug} />
    default: return serviceAreaPagesBySlug[slug]
      ? <ServiceAreaPage slug={slug} />
      : <ResourcePage slug={slug} />
  }
}
