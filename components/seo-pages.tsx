import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CTA, PageIntro } from '@/components/marketing-pages'
import type { BreadcrumbItem } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import {
  industryPages,
  industryPagesBySlug,
  serviceAreaPages,
  serviceAreaPagesBySlug,
  type IndustryPageContent,
  type ServiceAreaPlace,
  type ServiceAreaPageContent,
} from '@/lib/seo-pages'
import { localProjects } from '@/lib/site-content'
import { createBreadcrumbStructuredData, createServiceStructuredData } from '@/lib/seo'
import { notFound } from 'next/navigation'

const serviceAreaIndexBreadcrumbs: BreadcrumbItem[] = [
  { name: 'Home', path: '/' },
  { name: 'Service areas', path: '/service-areas' },
]

export function ServiceAreasIndexPage() {
  const provinces = serviceAreaPages.filter((page) => page.level === 'province')

  return (
    <main>
      <JsonLd data={createBreadcrumbStructuredData(serviceAreaIndexBreadcrumbs)} />
      <PageIntro
        eyebrow="South Africa / remote service"
        title="Website design service areas across South Africa."
        description="SihleB Digital Studio is based in Gauteng and works remotely with businesses throughout South Africa. These pages describe service coverage, not offices or branches."
        breadcrumbs={[{ name: 'Home', path: '/' }, { name: 'Service areas', path: '/service-areas' }]}
      />
      <section className="section-pad">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">Nationwide coverage</span>
            <h2 className="section-title">One remote process, clearly scoped for your business.</h2>
          </div>
          <div className="body-copy">
            <p>Project discussions, design reviews and handover are coordinated online. Each website is planned around agreed services, content and functionality; no province page implies a local SihleB office.</p>
            <p>Choose a province for regional information or visit the <Link href="/web-design-south-africa" className="line-link">South Africa overview <ArrowUpRight size={15} aria-hidden="true" /></Link> for nationwide service details.</p>
          </div>
        </div>
      </section>
      <section className="section-pad section-muted">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Nine provinces</span>
              <h2 className="section-title">Find your service area.</h2>
            </div>
          </div>
          <div className="insight-grid">
            {provinces.map((province) => {
              const cityPages = (province.places ?? []).filter(
                (place): place is ServiceAreaPlace & { href: string } => Boolean(place.href),
              )
              return (
                <article className="insight-card" key={province.slug}>
                  <span className="eyebrow">Province / remote coverage</span>
                  <h2>{province.name}</h2>
                  <p>{province.description}</p>
                  <Link className="line-link" href={`/${province.slug}`}>Website services in {province.name} <ArrowUpRight size={15} aria-hidden="true" /></Link>
                  {cityPages.length > 0 && (
                    <nav className="service-area-links" aria-label={`${province.name} city service areas`}>
                      {cityPages.map((place) => <Link href={place.href} key={place.href}>{place.name}<ArrowUpRight size={13} aria-hidden="true" /></Link>)}
                    </nav>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </section>
      <CTA title="Planning a website for your business?" label="Discuss your project" />
    </main>
  )
}

function getServiceAreaBreadcrumbs(area: ServiceAreaPageContent): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { name: 'Home', path: '/' },
    { name: 'Service areas', path: '/service-areas' },
  ]

  if (area.parent) {
    items.push({ name: area.parent.name, path: `/${area.parent.slug}` })
  }

  items.push({ name: area.name, path: `/${area.slug}` })
  return items
}

export function ServiceAreaPage({ slug }: { slug: string }) {
  const area = serviceAreaPagesBySlug[slug]
  if (!area) notFound()

  const breadcrumbs = getServiceAreaBreadcrumbs(area)
  const serviceStructuredData = createServiceStructuredData({
    slug,
    title: area.h1,
    description: area.description,
  })

  return (
    <main>
      <JsonLd data={createBreadcrumbStructuredData(breadcrumbs)} />
      {serviceStructuredData && <JsonLd data={serviceStructuredData} />}
      <PageIntro
        eyebrow={`${area.name} / remote website services`}
        title={area.h1}
        description={area.description}
        breadcrumbs={breadcrumbs}
      />
      <section className="section-pad">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">Website planning</span>
            <h2 className="section-title">{area.focusHeading}</h2>
          </div>
          <div className="body-copy">
            <p>{area.intro}</p>
            <p>{area.focusCopy}</p>
            <h3>Business types and use cases</h3>
            <ul className="plain-list">{area.businessExamples.map((example) => <li key={example}>{example}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="section-pad section-muted">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Useful website foundations</span>
              <h2 className="section-title">Build around real customer needs.</h2>
            </div>
          </div>
          <div className="promise-grid">
            {area.priorities.map((priority) => (
              <article className="promise" key={priority.heading}>
                <h3>{priority.heading}</h3>
                <p>{priority.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      {area.level === 'province' && area.places && (
        <section className="section-pad">
          <div className="wrap service-area-grid">
            <div>
              <span className="eyebrow">Town and city references</span>
              <h2 className="section-title">Remote coverage in {area.name}.</h2>
              <p className="body-copy">The places below are service-area references, not claims of a SihleB office. City links open pages with additional city-level information.</p>
            </div>
            <nav className="service-area-links" aria-label={`${area.name} towns and city pages`}>
              {area.places.map((place) => place.href
                ? <Link href={place.href} key={place.name}>{place.name}<ArrowUpRight size={14} aria-hidden="true" /></Link>
                : <span key={place.name}>{place.name}</span>)}
            </nav>
          </div>
        </section>
      )}
      {area.level === 'city' && area.parent && (
        <section className="section-pad">
          <div className="wrap about-grid">
            <div>
              <span className="eyebrow">Province coverage</span>
              <h2 className="section-title">More about {area.parent.name}.</h2>
            </div>
            <p className="body-copy">For province-level service coverage and links to other locations, visit the <Link href={`/${area.parent.slug}`} className="line-link">{area.parent.name} service-area page <ArrowUpRight size={15} aria-hidden="true" /></Link>.</p>
          </div>
        </section>
      )}
      <section className="section-pad section-muted">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">Frequently asked questions</span>
            <h2 className="section-title">A few practical details.</h2>
          </div>
          <div className="faq-list">
            {area.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CTA
        title={`Planning a website in ${area.name}?`}
        label="Discuss your project"
        href={`/contact?service=${encodeURIComponent('Website design or redesign')}`}
      />
    </main>
  )
}

const industryIndexBreadcrumbs: BreadcrumbItem[] = [
  { name: 'Home', path: '/' },
  { name: 'Industries', path: '/industries' },
]

export function IndustryIndexPage() {
  return (
    <main>
      <JsonLd data={createBreadcrumbStructuredData(industryIndexBreadcrumbs)} />
      <PageIntro
        eyebrow="Website design / selected industries"
        title="Digital planning for established South African businesses."
        description="Explore practical customer, operational and technical challenges across the approved target industries. Relevant project previews are clearly labelled; the NMAS Innovations project is an internal example, not an external client case study."
        breadcrumbs={industryIndexBreadcrumbs}
      />
      <section className="section-pad">
        <div className="wrap insight-grid">
          {industryPages.map((industry) => (
            <article className="insight-card" key={industry.slug}>
              <span className="eyebrow">Website planning / {industry.name}</span>
              <h2>{industry.h1}</h2>
              <p>{industry.description}</p>
              <Link className="line-link" href={`/industries/${industry.slug}`}>Explore {industry.name} website planning <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section-pad section-muted">
        <div className="wrap about-grid">
          <div>
            <span className="eyebrow">Other project needs</span>
            <h2 className="section-title">Choose a service by the work you need.</h2>
          </div>
          <div className="body-copy">
            <p>For online retail, see the existing <Link href="/ecommerce-website-design-south-africa" className="line-link">e-commerce website service <ArrowUpRight size={15} aria-hidden="true" /></Link>. For broader requirements, browse <Link href="/services" className="line-link">all website services <ArrowUpRight size={15} aria-hidden="true" /></Link> or review <Link href="/work" className="line-link">the full project portfolio <ArrowUpRight size={15} aria-hidden="true" /></Link>.</p>
          </div>
        </div>
      </section>
      <CTA title="Have a digital challenge in your industry?" label="Discuss the solution" />
    </main>
  )
}

function getIndustryBreadcrumbs(industry: IndustryPageContent): BreadcrumbItem[] {
  return [
    { name: 'Home', path: '/' },
    { name: 'Industries', path: '/industries' },
    { name: industry.name, path: `/industries/${industry.slug}` },
  ]
}

export function IndustryPage({ slug }: { slug: string }) {
  const industry = industryPagesBySlug[slug]
  if (!industry) notFound()

  const breadcrumbs = getIndustryBreadcrumbs(industry)
  const projects = industry.projectSlugs.map((projectSlug) => {
    const project = localProjects.find((candidate) => candidate.slug === projectSlug)
    if (!project) throw new Error(`Industry page "${slug}" references missing project "${projectSlug}".`)
    return project
  })
  const serviceStructuredData = createServiceStructuredData({
    slug: `industries/${slug}`,
    title: industry.h1,
    description: industry.description,
  })
  const audienceLabel = industry.slug === 'technology-ict'
    ? 'technology or professional services'
    : industry.name.toLowerCase()

  return (
    <main>
      <JsonLd data={createBreadcrumbStructuredData(breadcrumbs)} />
      {serviceStructuredData && <JsonLd data={serviceStructuredData} />}
      <PageIntro
        eyebrow={`Website design / ${industry.name}`}
        title={industry.h1}
        description={industry.description}
        breadcrumbs={breadcrumbs}
      />
      <section className="section-pad">
        <div className="wrap rich-content">
          <p>{industry.intro}</p>
          {industry.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.list && <ul>{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
        </div>
      </section>
      <section className="section-pad section-muted">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Portfolio references</span>
              <h2 className="section-title">Related website previews.</h2>
            </div>
          </div>
          <div className="insight-grid">
            {projects.map((project) => (
              <article className="insight-card" key={project.slug}>
                <span className="eyebrow">{project.projectType === 'internal' ? 'Internal project preview' : 'Client website preview'}</span>
                <h3>{project.title}</h3>
                <p>{project.description} This link opens the existing project destination; no performance results are claimed.</p>
                <a className="line-link" href={project.destination} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${project.title} website (opens in a new tab)`}>
                  Visit website <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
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
      <CTA
        title={`Have a digital or operational challenge in ${audienceLabel}?`}
        label="Discuss the problem"
        href={`/contact?service=${encodeURIComponent('Not sure yet')}`}
      />
    </main>
  )
}

