import { notFound } from 'next/navigation'
import { PageIntro } from '@/components/marketing-pages'
import { Breadcrumbs, type BreadcrumbItem } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { IndustryEntrySections } from '@/components/industry-entry-sections'
import type { IndustryEntry } from '@/data/industries/types'
import { industryHubsBySlug } from '@/data/industries'
import { createBreadcrumbStructuredData } from '@/lib/seo'

export function IndustryEntryPage({ industry }: { industry: IndustryEntry }) {
  const hub = industryHubsBySlug[industry.hubSlug]
  if (!hub || industry.slug === industry.hubSlug) notFound()

  const breadcrumbs: BreadcrumbItem[] = [
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries' },
    { name: hub.name, path: `/industries/${hub.slug}` },
    { name: industry.name, path: `/industries/${hub.slug}/${industry.slug}` },
  ]

  return (
    <main>
      <JsonLd data={createBreadcrumbStructuredData(breadcrumbs)} />
      <PageIntro
        eyebrow={`Website design / ${industry.name}`}
        title={industry.h1}
        description={industry.metaDescription}
        breadcrumbs={breadcrumbs}
      />
      <section className="section-pad">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">{hub.name} / specialist planning</span>
            <h2 className="section-title">A useful website starts with the work buyers need to do.</h2>
          </div>
          <div className="body-copy">
            <p>{industry.metaDescription}</p>
            <p>
              Scope, content and workflow depend on the business. This page outlines common planning
              questions rather than claiming that every business in this industry operates alike.
            </p>
          </div>
        </div>
      </section>
      <IndustryEntrySections industry={industry} />
    </main>
  )
}
