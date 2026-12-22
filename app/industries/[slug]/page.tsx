import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { IndustryPage } from '@/components/seo-pages'
import { industryPages, industryPagesBySlug } from '@/lib/seo-pages'
import { createPageMetadata } from '@/lib/seo'

type IndustryPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return industryPages.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params
  const industry = industryPagesBySlug[slug]
  if (!industry) notFound()

  return createPageMetadata({
    title: industry.h1,
    description: industry.description,
    path: `/industries/${slug}`,
  })
}

export default async function IndustryDetailPage({ params }: IndustryPageProps) {
  const { slug } = await params
  return <IndustryPage slug={slug} />
}
