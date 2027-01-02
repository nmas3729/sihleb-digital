import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { IndustryPage } from '@/components/seo-pages'
import { industryHubsBySlug, industryHubs } from '@/data/industries'
import { createPageMetadata } from '@/lib/seo'

type IndustryPageProps = {
  params: Promise<{ hubSlug: string }>
}

export function generateStaticParams() {
  return industryHubs.map(({ slug }) => ({ hubSlug: slug }))
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { hubSlug } = await params
  const industryHub = industryHubsBySlug[hubSlug]
  if (!industryHub) notFound()

  const title = industryHub.metaTitle.replace(/\s\|\sSihleB$/, '')
  return createPageMetadata({
    title,
    description: industryHub.metaDescription,
    path: `/industries/${hubSlug}`,
    indexable: industryHub.indexed,
  })
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const { hubSlug } = await params
  if (!industryHubsBySlug[hubSlug]) notFound()
  return <IndustryPage slug={hubSlug} />
}
