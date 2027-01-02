import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { industryEntriesBySlug } from '@/data/industries'
import type { IndustryEntry } from '@/data/industries/types'
import { localProjects } from '@/lib/site-content'
import { IndustryQuotePreview } from '@/components/IndustryQuotePreview'
import { IndustryPricingSummary } from '@/components/pricing-display'
import { JsonLd } from '@/components/json-ld'

export function IndustryEntrySections({ industry }: { industry: IndustryEntry }) {
  const project = industry.clientProject
    ? localProjects.find((candidate) => candidate.title === industry.clientProject?.name)
    : undefined

  if (industry.clientProject && !project) {
    throw new Error(
      `Industry "${industry.slug}" references missing verified project "${industry.clientProject.name}".`,
    )
  }

  const relatedIndustries = industry.relatedSlugs.map((slug) => {
    const related = industryEntriesBySlug[slug]
    if (!related) {
      throw new Error(`Industry "${industry.slug}" references missing related industry "${slug}".`)
    }
    return related
  })

  const serviceStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: industry.h1,
    serviceType: `Website design and digital planning for ${industry.name}`,
    description: industry.metaDescription,
    areaServed: 'South Africa',
  }
  const faqStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: industry.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  return (
    <>
      <JsonLd data={serviceStructuredData} />
      <JsonLd data={faqStructuredData} />

      <section className="section-pad">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Operational risks and practical fixes</span>
              <h2 className="section-title">Find the leaks in the customer workflow.</h2>
            </div>
          </div>
          <div className="insight-grid">
            {industry.risks.map((risk, index) => (
              <article className="insight-card" key={risk}>
                <span className="eyebrow">Risk / {index + 1}</span>
                <h3>{risk}</h3>
                <p>{industry.fixes[index]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad section-muted">
        <div className="wrap form-layout">
          <div>
            <span className="eyebrow">Sample quote or enquiry</span>
            <h2 className="section-title">Start with the details that shape the scope.</h2>
            <p className="body-copy">
              This sample form prepares a WhatsApp handoff using the information relevant to this industry.
            </p>
          </div>
          <IndustryQuotePreview industry={industry} />
        </div>
      </section>

      <section className="section-pad">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Project reference</span>
              <h2 className="section-title">A relevant project or sample workflow.</h2>
            </div>
          </div>
          {project && project.liveLinkEnabled !== false ? (
            <article className="insight-card">
              <span className="eyebrow">
                {industry.clientProject?.internal ? 'Internal project preview' : 'Verified client website preview'}
              </span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a className="line-link" href={project.destination} target="_blank" rel="noopener noreferrer">
                Visit website <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          ) : (
            <article className="insight-card">
              <span className="eyebrow">Sample workflow preview</span>
              <h3>{industry.name} enquiry flow</h3>
              <p>
                Example only: service information → structured enquiry → business review → agreed next step.
                This is not a client project or a claim about a deployed system.
              </p>
            </article>
          )}
        </div>
      </section>

      <IndustryPricingSummary />

      <section className="section-pad">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">South African operating context</span>
            <h2 className="section-title">Plan intake for local customers.</h2>
          </div>
          <div className="body-copy">
            <p>{industry.saContext}</p>
            <p>
              Source:{' '}
              <a href={industry.saContextSource} target="_blank" rel="noopener noreferrer">
                International Telecommunication Union National Numbering Plans
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad section-muted">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">Related industries</span>
            <h2 className="section-title">Explore adjacent workflows.</h2>
          </div>
          <nav className="insight-grid" aria-label={`Related ${industry.name} industries`}>
            {relatedIndustries.map((related) => (
              <Link
                className="insight-card"
                href={`/industries/${related.hubSlug}/${related.slug}`}
                key={related.slug}
              >
                <span className="eyebrow">{related.name}</span>
                <span className="line-link">
                  Explore this industry <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="section-pad">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">Frequently asked questions</span>
            <h2 className="section-title">Scope, features and expectations.</h2>
          </div>
          <div className="faq-list">
            {industry.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
