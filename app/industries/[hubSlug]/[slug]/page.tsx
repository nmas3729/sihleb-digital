import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { industryRegistry } from '@/data/industries'
import { IndustryEntryPage } from '@/components/industry-entry-page'
import { createPageMetadata } from '@/lib/seo'

type IndustryRouteProps = {
  params: Promise<{ hubSlug: string; slug: string }>
}

function findEntry(hubSlug: string, slug: string) {
  return industryRegistry.find(
    (entry) => entry.hubSlug === hubSlug && entry.slug === slug,
  )
}

export function generateStaticParams({
  params,
}: {
  params: { hubSlug: string }
}) {
  return industryRegistry
    .filter((entry) => entry.hubSlug === params.hubSlug)
    .map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: IndustryRouteProps): Promise<Metadata> {
  const { hubSlug, slug } = await params
  const industry = findEntry(hubSlug, slug)
  if (!industry) notFound()

  const title = industry.metaTitle.replace(/\s\|\sSihleB$/, '')
  return {
    ...createPageMetadata({
      title,
      description: industry.metaDescription,
      path: `/industries/${industry.hubSlug}/${industry.slug}`,
      indexable: industry.indexed,
    }),
    robots: { index: industry.indexed, follow: true },
  }
}

export default async function IndustryDetailPage({
  params,
}: IndustryRouteProps) {
  const { hubSlug, slug } = await params
  const industry = findEntry(hubSlug, slug)
  if (!industry) notFound()
  return <IndustryEntryPage industry={industry} />
}
