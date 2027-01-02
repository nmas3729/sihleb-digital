import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RegionalOfferPage } from '@/components/regional-offer-page'
import { findRegionalOffer, regionalOffers } from '@/data/regional-offers'
import { createRegionalPageMetadata } from '@/lib/seo'

type PageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return regionalOffers.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const offer = findRegionalOffer(slug)
  if (!offer) {
    return { title: 'الصفحة غير موجودة | SihleB', robots: { index: false, follow: false } }
  }

  return createRegionalPageMetadata({
    slug,
    countryCode: offer.countryCode,
    locale: 'ar',
    title: `مواقع لشركات تركيب وصيانة المكيفات في ${offer.countryArabic}`,
    description: `نساعد شركات تركيب وصيانة المكيفات في ${offer.countryArabic} على تعزيز حضورها عبر الإنترنت، وتسهيل طلب العملاء عروض الأسعار عبر واتساب.`,
  })
}

export default async function ArabicRegionalPage({ params }: PageProps) {
  const { slug } = await params
  const offer = findRegionalOffer(slug)
  if (!offer) notFound()

  return <RegionalOfferPage offer={offer} locale="ar" />
}
