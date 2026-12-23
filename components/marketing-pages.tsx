import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowUpRight, Check } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { ExpressEnquiryForm } from '@/components/express-enquiry-form'
import { ProjectShowcase } from '@/components/project-showcase'
import { localInsights, localResources } from '@/lib/site-content'
import { Breadcrumbs, type BreadcrumbItem } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { createBreadcrumbStructuredData, createServiceStructuredData } from '@/lib/seo'
import { getServiceCategory } from '@/lib/analytics'
import { createWhatsAppUrl } from '@/lib/whatsapp'

type IntroProps = { eyebrow: string; title: string; description: string; breadcrumbs?: BreadcrumbItem[] }

export function PageIntro({ eyebrow, title, description, breadcrumbs }: IntroProps) {
  return (
    <section className="dark-section">
      <div className="wrap page-intro">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <span className="eyebrow brand-accent">{eyebrow}</span>
        <h1 className="display text-balance font-serif">{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}

export function CTA({ title = 'Have a project in mind?', label = 'Start a conversation', href = '/contact' }: { title?: string; label?: string; href?: string }) {
  return (
    <section className="section-pad">
      <div className="wrap cta-panel">
        <h2>{title}</h2>
        <Link href={href} className="btn">{label} <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  )
}

export function AboutPage() {
  return (
    <main>
      <PageIntro eyebrow="The studio" title="Thoughtful digital work. A direct working relationship." description="SihleB Digital Studio is the web design and development division of NMAS Innovations (Pty) Ltd. We design and build business websites, online stores and web applications, with technical SEO, managed hosting and maintenance available around the work." />
      <section className="section-pad"><div className="wrap about-grid">
        <div className="about-brand-column"><span className="eyebrow">About the studio</span><Image className="about-brand-image" src="/images/sihleb-apple-logo.png" alt="Red apple featuring the SihleB logo and Web Design + Hosting tagline" width={640} height={640} /></div>
        <div><h2 className="section-title">A capable web partner, without the agency layers.</h2><p className="body-copy">Founded in 2023 by an IT engineer with more than 25 years of experience, SihleB began with a simple frustration: businesses stuck with slow, unreliable hosting, overcomplicated web projects and unclear pricing. We make professional web design and dependable hosting straightforward, with direct communication from the people doing the work.</p><p className="body-copy">We stay involved from the first conversation through design, development, testing and launch. The people shaping the work remain available to explain decisions, share progress and support the website after it goes live.</p></div>
      </div></section>
      <section className="dark-section section-pad"><div className="wrap about-grid"><div><span className="eyebrow brand-accent">Part of NMAS Innovations</span><h2 className="section-title">Part of something bigger.</h2></div><div className="body-copy body-copy-light"><p>SihleB Digital Studio is a division of NMAS Innovations (Pty) Ltd. SihleB remains focused on websites, e-commerce, managed website hosting and Website Care.</p><p>For broader IT support and technology needs, connect with NMAS Innovations directly. Its published services include ICT hardware sourcing and supply, software licensing, procurement support and nationwide distribution.</p><a className="line-link" href="https://nmas.co.za/" target="_blank" rel="noopener noreferrer" aria-label="Explore NMAS Innovations (opens in a new tab)">Explore NMAS Innovations <ArrowUpRight size={15} aria-hidden="true" /></a></div></div></section>
      <section className="section-pad"><div className="wrap about-grid"><div><span className="eyebrow">Our philosophy</span><h2 className="section-title">Make the useful things work beautifully.</h2></div><div className="body-copy"><p>Good digital work starts with understanding the business, its customers and the job the website needs to do. We agree on a practical scope before design begins, then make the important information and next step easy to find.</p><p>We work with small and growing businesses, professional service providers, retailers and organisations that want a considered web presence and a direct relationship with the people building it.</p></div></div></section>
      <section className="section-pad section-muted"><div className="wrap promise-grid">{[['Direct communication','Clear conversations, shared decisions and agreed next steps.'],['Premium, practical design','A visual system and content structure shaped around your customers.'],['Dependable technology','Responsive builds with performance, accessibility, SSL and technical SEO foundations in mind.'],['Support after launch','Managed hosting, maintenance and practical help from a real person.']].map(([title, description]) => <article className="promise" key={title}><h2>{title}</h2><p>{description}</p></article>)}</div></section>
      <section className="dark-section section-pad"><div className="wrap about-grid"><div><span className="eyebrow brand-accent">How we work</span><h2 className="section-title">From requirements to a supported launch.</h2></div><div className="process-list">{[['Discuss','Understand the business, audience, requirements and priorities.'],['Agree scope','Set the pages, functionality, content responsibilities and commercial terms.'],['Design','Plan the experience and visual direction around the approved scope.'],['Develop','Build the responsive website, store or application and its agreed integrations.'],['Test and launch','Review key screens and journeys, resolve issues and complete launch checks.'],['Support','Stay available for hosting, maintenance and the next stage of work.']].map(([title, text], index) => <article key={title}><span className="font-mono">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
      <section className="section-pad"><div className="wrap about-grid"><div><span className="eyebrow">Design and development</span><h2 className="section-title">A considered experience, built to work across screens.</h2></div><div className="body-copy"><p>We bring structure, visual design and development together so a website feels consistent and remains straightforward to use on phones, tablets and desktops. Technical SEO foundations and performance-minded implementation are part of the build, not a promise of search rankings or business results.</p><p>Based in Gauteng, South Africa, SihleB works remotely with businesses throughout the country. Project reviews and approvals are coordinated online, so clients can work directly with the people building their website without needing an in-person meeting.</p></div></div></section>
      <section className="express-band"><div className="wrap express-band-inner"><div><span className="eyebrow">After launch</span><h2 className="section-title">The relationship doesn’t end at go-live.</h2><p>We can continue looking after the technical side through managed hosting, SSL, backups, maintenance and ongoing support. The exact service and renewal terms are agreed up front.</p></div><div className="express-price"><Link href="/services" className="line-link">Hosting and maintenance <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div></section>
      <CTA title="Tell us what your business needs from its website." label="Discuss a project" />
    </main>
  )
}

const services = [
  { title: 'Website design and redesign', enquiryService: 'Website design or redesign', fit: 'Businesses launching a new site or replacing one that no longer reflects their work.', summary: 'A clear structure and visual direction shaped around your brand, customers and business goals.', detail: 'For new websites and redesigns alike, we plan how information is organised and how visitors move from first impression to the right next step. The design is made for your agreed scope rather than a generic theme.' },
  { title: 'Web development', enquiryService: 'Web development', fit: 'Businesses with defined website requirements, functionality or integrations to build.', summary: 'Responsive, maintainable builds that work across devices and support the agreed business requirements.', detail: 'We develop the approved pages and useful functionality, with practical attention to mobile layouts, performance, forms and integrations. Larger or custom requirements are scoped separately.' },
  { title: 'E-commerce websites', enquiryService: 'E-commerce website', fit: 'Retailers planning to present products and support online purchases.', summary: 'Online stores that make products easier to discover, understand and purchase.', detail: 'Product and category structure, mobile buying journeys, payment paths and operational requirements are planned before the store is quoted.' },
  { title: 'Hosting, maintenance and business email', enquiryService: 'Hosting, maintenance and business email', fit: 'Website owners looking for ongoing hosting, maintenance or business email support.', summary: 'Hosting and ongoing care from the people who know how the website was built.', detail: 'Standalone managed hosting starts from R250 per month. Qualifying website packages include 12 months of managed hosting; that included service renews at R149.99 per month after the first year. Business email is included where the package specifies it and renews at R35.99 per mailbox per month. The client pays the domain renewal. Maintenance is available from R450 per month, with the scope agreed to the support required.' },
  { title: 'SEO and website optimisation', enquiryService: 'SEO and website optimisation', fit: 'Businesses seeking clearer technical foundations for people and search engines.', summary: 'Search-ready structure and performance foundations, without promises of rankings or sales.', detail: 'Technical SEO foundations, page structure, metadata and performance improvements help search engines and people understand the website. Ongoing search growth also depends on content, authority and continual optimisation.' },
  { title: 'Custom software and web applications', enquiryService: 'Custom software or web application', fit: 'Teams whose requirements extend beyond standard website pages or off-the-shelf tools.', summary: 'Purpose-built digital tools for workflows that do not fit an off-the-shelf website.', detail: 'Web applications, portals, integrations and automation are scoped around your users, data and operational requirements. Advanced builds are quoted separately after discovery.' },
]

export function ServicesPage() {
  const serviceStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        description: service.summary,
        provider: { '@id': 'https://sihleb.co.za/#organization' },
        areaServed: 'South Africa',
      },
    })),
  }
  return (
    <main>
      <JsonLd data={serviceStructuredData} />
      <PageIntro eyebrow="What we do" title="Website design, development, hosting and support." description="SihleB brings website design, development, hosting and support together. Start with the service you need; we’ll agree on the scope before work begins." />
      <section className="section-pad"><div className="wrap service-list">{services.map((service, index) => <article className="service-detail" key={service.title}><span className="service-number">0{index + 1}</span><div><h2>{service.title}</h2><p className="service-summary">{service.summary}</p></div><div><p className="service-fit"><strong>Best for:</strong> {service.fit}</p><p className="service-copy">{service.detail}</p><Link href={`/contact?service=${encodeURIComponent(service.enquiryService)}`} className="line-link" data-analytics-event="service_cta_click" data-button-location="services" data-cta-type="service_enquiry" data-service-category={getServiceCategory(service.enquiryService)} aria-label={`Discuss ${service.title}`}>Discuss this service <ArrowUpRight size={15} aria-hidden="true" /></Link></div></article>)}</div></section>
      <section className="section-pad section-muted"><div className="wrap about-grid"><div><span className="eyebrow">Choose a starting point</span><h2 className="section-title">Match the scope to the work.</h2></div><div className="body-copy"><p>Compare the page limits, deliverables and renewal terms before choosing a package. E-commerce and custom development requirements are scoped separately where needed.</p><p><Link href="/pricing" className="line-link">Compare website packages and pricing <ArrowUpRight size={15} aria-hidden="true" /></Link></p><p><Link href="/industries" className="line-link">Explore website planning by industry <ArrowUpRight size={15} aria-hidden="true" /></Link></p></div></div></section>
      <section className="dark-section section-pad"><div className="wrap about-grid"><div><span className="eyebrow brand-accent">Delivery</span><h2 className="section-title">A clear route from brief to launch.</h2></div><div className="body-copy body-copy-light"><p>Eligible website projects can be completed in 3–5 days once the project scope, initial payment and required content are confirmed. Larger projects and custom integrations may take longer. Client feedback and approvals affect the schedule.</p><p>SihleB Digital Studio is based in Gauteng and works remotely with businesses throughout South Africa. Service-area pages describe remote coverage and do not claim offices or branches in those cities.</p></div></div></section>
      <CTA title="Not sure which service fits? We’ll help you scope it." />
    </main>
  )
}

export async function WorkPage() {
  return <main><PageIntro eyebrow="Client work and concepts" title="Real businesses. Real projects. Clearly labelled." description="A selection of SihleB client websites and the NMAS Innovations internal site. Concept directions are shown separately and are not described as commissioned client work." /><ProjectShowcase /><ConceptWork /><section className="section-pad section-muted"><div className="wrap about-grid"><div><span className="eyebrow">Explore the work behind the projects</span><h2 className="section-title">Design, development and online stores.</h2></div><p className="body-copy">See the full <Link href="/services" className="line-link">website service list <ArrowUpRight size={15} aria-hidden="true" /></Link>, explore <Link href="/industries" className="line-link">industry website planning <ArrowUpRight size={15} aria-hidden="true" /></Link> or learn about <Link href="/ecommerce-website-design-south-africa" className="line-link">e-commerce website design <ArrowUpRight size={15} aria-hidden="true" /></Link>.</p></div></section><CTA title="Seen a project that feels relevant?" label="Discuss similar work" href="/contact?service=Website%20design%20or%20redesign" /></main>
}

function ConceptWork() {
  const concepts = [
    ['After Dark AD', 'Hospitality concept direction'],
    ['Field Notes', 'Consulting concept direction'],
    ['The Good Work / TGW', 'Creative studio concept direction'],
  ]
  return <section id="concept-directions" className="section-pad"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">Exploration only</span><h2 className="section-title">Concept directions</h2></div><p className="body-copy">These are presentation concepts, not commissioned client projects or business outcomes.</p></div><div className="concept-grid">{concepts.map(([name, type]) => <article key={name} className="concept-card"><span className="eyebrow">Concept work</span><h3>{name}</h3><p>{type}</p></article>)}</div></div></section>
}

const packages = [
  { name: 'Essential', price: 'R7,700', pages: 'Up to 5 pages', features: ['Custom design for the agreed scope', 'Mobile-ready layout', 'WhatsApp and direct email links', 'Custom API contact form available as an optional add-on'] },
  { name: 'Launch', price: 'R13,700', pages: 'Up to 10 pages', features: ['Custom page layouts', 'Foundational SEO', 'Custom API-connected enquiry form', 'WhatsApp integration'] },
  { name: 'Growth', price: 'R18,500', pages: 'Up to 20 pages', features: ['Conversion-focused structure', 'Analytics and lead tracking', 'Speed tuning', 'Custom API enquiry forms'] },
  { name: 'Signature', price: 'R32,000+', pages: 'Scoped per project', features: ['Project-specific UX planning', 'Custom design system', 'E-commerce or third-party API integrations', 'Priority technical support'] },
]

export function RegionalPricingSummary() {
  return (
    <section className="section-pad">
      <div className="wrap">
        <div className="section-heading">
          <div><span className="eyebrow">Website packages</span><h2 className="section-title font-serif">Clear starting points. Scope confirmed before work.</h2></div>
          <p className="body-copy">Our studio websites are designed and built for the agreed scope. We do not use third-party themes.</p>
        </div>
        <div className="pricing-grid">
          {packages.map((plan) => <article className="pricing-card" key={plan.name}>
            <div className="pricing-heading"><div><span className="eyebrow">{plan.name}</span><p className="pricing-pages">{plan.pages}</p></div><p className="pricing-price">{plan.price}</p></div>
            <ul>{plan.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul>
            <Link href={`/contact?service=${encodeURIComponent('Website design or redesign')}&package=${encodeURIComponent(plan.name)}`} className="line-link" data-analytics-event="pricing_cta_click" data-button-location="pricing" data-cta-type="package_enquiry" data-service-category="website_design" data-package-name={plan.name}>Discuss {plan.name} <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </article>)}
        </div>
        <div className="regional-pricing-terms">
          <p className="fine-print">Qualifying packages include 12 months of managed hosting, one .co.za domain registration for the first year and three business email accounts for 12 months. Other domain extensions are quoted at registrar cost.</p>
          <p className="fine-print">After year one, package hosting renews at R149.99 per month and business email at R35.99 per mailbox per month (three mailboxes: R107.97 per month). The client pays the domain renewal fee. SihleB is not VAT registered, so VAT is not added.</p>
          <p className="fine-print">A 50% deposit is required to start. The balance, milestones, cancellation terms and package-specific exclusions are confirmed in the written quote. Advanced applications, booking platforms, portals, marketplaces and complex software are quoted separately. You may move your website to another hosting provider.</p>
          <p className="fine-print"><Link href="/pricing" className="line-link">Review full package details and terms <ArrowUpRight size={15} aria-hidden="true" /></Link></p>
        </div>
      </div>
    </section>
  )
}

export function PricingPage() {
  return (
    <main>
      <PageIntro eyebrow="Website investment" title="Website design packages and pricing." description="Choose a package as a starting point. Your final written quote reflects the agreed pages, content readiness, custom functionality and design complexity." />
      <section className="section-pad"><div className="wrap pricing-grid">{packages.map((plan) => <article className="pricing-card" key={plan.name}><div className="pricing-heading"><div><span className="eyebrow">{plan.name}</span><p className="pricing-pages">{plan.pages}</p></div><p className="pricing-price">{plan.price}</p></div><ul>{plan.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul><Link href={`/contact?service=${encodeURIComponent('Website design or redesign')}&package=${encodeURIComponent(plan.name)}`} className="line-link" data-analytics-event="pricing_cta_click" data-button-location="pricing" data-cta-type="package_enquiry" data-service-category="website_design" data-package-name={plan.name}>Discuss {plan.name} <ArrowUpRight size={15} aria-hidden="true" /></Link></article>)}</div></section>
      <section className="section-pad section-muted"><div className="wrap"><p className="body-copy">Need help choosing a deliverable? Browse <Link href="/services" className="line-link">website services <ArrowUpRight size={15} aria-hidden="true" /></Link>, review <Link href="/ecommerce-website-design-south-africa" className="line-link">e-commerce project scope <ArrowUpRight size={15} aria-hidden="true" /></Link> or read about <Link href="/custom-software-south-africa" className="line-link">custom web applications <ArrowUpRight size={15} aria-hidden="true" /></Link>.</p></div></section>
      <section className="dark-section section-pad"><div className="wrap about-grid"><div><span className="eyebrow brand-accent">Included with qualifying packages</span><h2 className="section-title">The year-one details, upfront.</h2></div><div className="body-copy body-copy-light"><ul className="included-list">{['12 months of managed hosting.', 'One .co.za domain registration for the first year. Other extensions are quoted at registrar cost.', 'Three business email accounts for 12 months.', 'After year one: hosting renews at R149.99 per month.', 'After year one: business email renews at R35.99 per mailbox per month (three mailboxes: R107.97/month).', 'The client pays the domain renewal fee.', 'SihleB Digital Studio is not VAT registered; VAT is not added.'].map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul><p className="fine-print">A 50% deposit is required to start a project. The balance, project milestones, cancellation terms and any package-specific exclusions are confirmed in the written quote or agreement. You may move your website to another hosting provider.</p><p className="fine-print">Advanced web applications, booking platforms, customer portals, marketplaces and complex software are quoted separately according to requirements and scope.</p></div></div></section>
      <CTA title="Not sure which package fits? We’ll help you scope it." />
    </main>
  )
}

export function ExpressPage() {
  return (
    <main className="express-page">
      <PageIntro eyebrow="Managed website plans / South Africa" title="SihleB Managed Website Plans" description="Choose a professionally designed website with managed hosting, Website Care and ongoing support through a predictable monthly subscription." />
      <section className="section-pad"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">Choose a plan</span><h2 className="section-title font-serif">A website and support to suit your next step.</h2></div></div><div className="managed-plan-cards">
        <article className="pricing-card managed-plan-card"><span className="eyebrow">Express</span><p className="pricing-price">R450<span className="price-unit">/month</span></p><p className="service-copy">A fixed-scope, one-page website. Custom built on SihleB’s in-house layout. Your logo, colours, copy and photos — not a bought template. Express keeps a simple site online.</p><Link href="#express-enquiry" className="line-link">Enquire about Express <ArrowUpRight size={15} aria-hidden="true" /></Link></article>
        <article id="essential" className="pricing-card managed-plan-card managed-plan-featured"><span className="eyebrow">Essential</span><p className="pricing-price">R950<span className="price-unit">/month</span></p><p className="service-copy">If you want monthly improvements and a designer on call, that&apos;s Essential.</p><p className="service-copy">Custom designed and built for your business, then hosted and looked after.</p><Link href="#express-enquiry" className="line-link">Enquire about Essential <ArrowUpRight size={15} aria-hidden="true" /></Link></article>
      </div><div className="managed-plan-options"><p><strong>Launch</strong><span>Monthly plan available</span></p><p><strong>Growth</strong><span>Monthly plan available</span></p><p><strong>Signature</strong><span>Custom managed plan</span></p></div><p className="tax-note">SihleB is not VAT registered, so VAT is not added.</p></div></section>
      <section className="section-pad section-muted"><div className="wrap about-grid"><div><span className="eyebrow">Website design and development</span><h2 className="section-title">A website built to your agreed plan.</h2><p className="body-copy">SihleB professionally designs and develops your website according to the agreed scope of your selected plan. Pages, features, design requirements and deliverables are agreed before development begins.</p></div><div><span className="eyebrow">Ongoing website management and support</span><h2 className="section-title">Managed and supported while your plan is active.</h2><ul className="included-list managed-benefits">{['SSL and daily backups', 'Website Care and maintenance', 'Defined monthly website-change allowance', 'Defined monthly support-hour allowance'].map((item) => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul><p className="fine-print">Monthly website-change and support allowances depend on the selected plan. They are limited allowances, not unlimited services. Requests outside the agreed plan scope or monthly allowances may require a separate quotation or additional charge.</p></div></div></section>
      <section className="dark-section section-pad"><div className="wrap about-grid"><div><span className="eyebrow brand-accent">Express scope</span><h2 className="section-title">A focused one-page website, delivered quickly.</h2></div><div className="express-columns"><ul><li>One landing page with a predefined in-house SihleB layout; section order, grid and navigation stay fixed.</li><li>Personalised using your logo, colours, typography, supplied copy and photos.</li><li>Mobile-ready, with WhatsApp and direct email links as website features.</li><li>SSL, daily backups and one consolidated revision round.</li></ul><div><h3>Outside the fixed scope</h3><ul><li>Copywriting or logo design is not included in the fixed scope.</li><li>Extra pages</li><li>Booking, e-commerce or custom integrations</li><li>Discovery calls</li></ul><Link href="/pricing" className="line-link">Compare website packages <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div></div></section>
      <section className="section-pad"><div className="wrap about-grid"><div><span className="eyebrow">Domain included with your plan</span><h2 className="section-title">A .co.za domain while your subscription is active.</h2></div><div className="body-copy"><p>A .co.za domain is included at no additional cost and remains included for as long as your managed subscription remains active.</p><p>Other domain extensions are available at an additional cost.</p></div></div></section>
      <section className="section-pad section-muted"><div className="wrap about-grid"><div><span className="eyebrow">Website content</span><h2 className="section-title">Your content, your voice.</h2></div><div className="body-copy"><p>Website content and copywriting are supplied by the client. If you need SihleB to develop or write your website content, this can be arranged at an additional cost.</p></div></div></section>
      <section className="section-pad"><div className="wrap about-grid"><div><span className="eyebrow">Managed Website Plans</span><h2 className="section-title">Simple monthly payments. Professionally managed websites.</h2></div><div className="body-copy"><p>A refundable commitment deposit equal to one month&apos;s subscription is required before development begins.</p><p>Pay the deposit by EFT or an authorised debit collection. Your ongoing monthly subscription is collected automatically by debit order, subject to your approved payment mandate.</p><p>Hosting, business email, Website Care and customer support are included while your managed plan is active.</p></div></div></section>
      <section className="section-pad section-muted"><div className="wrap about-grid"><div><span className="eyebrow">Delivery timeframes</span><h2 className="section-title">Timelines begin when the required payment and content are ready.</h2></div><div className="body-copy"><ul className="plain-list"><li><strong>Express:</strong> 1–2 days, once payment and all required content, logo and contact details are received.</li><li><strong>Essential:</strong> 3–5 days, once the required content and initial payment are received.</li><li><strong>Launch, Growth and Signature:</strong> Delivery arrangements are agreed according to the selected plan and scope.</li></ul></div></div></section>
      <section className="section-pad section-muted"><div className="wrap about-grid"><div><span className="eyebrow">Clear scope</span><h2 className="section-title">A ready-to-launch website.</h2></div><div className="body-copy"><p>The one-page Express scope is designed for customers who have their final content, logo and contact details ready. WhatsApp and email links are features within the website; WhatsApp remains a separate contact option if you would rather speak directly.</p><p>Once-off SihleB website packages remain available at their published prices. <Link href="/pricing" className="line-link">View the existing package options <ArrowUpRight size={15} aria-hidden="true" /></Link></p><div className="faq-list"><details><summary>Do you use WordPress, Wix or templates?</summary><p>No. We custom-build the website. Express uses our in-house layout; Essential is designed to your agreed pages and look.</p></details></div></div></div></section>
      <section id="express-enquiry" className="section-pad"><div className="wrap form-layout"><div><span className="eyebrow">Request a managed website</span><h2 className="section-title">Tell us what you’re looking for.</h2><p className="body-copy">Complete the managed plan enquiry and send it to SihleB by email. We respond within one business day; WhatsApp is also available as a separate contact option.</p><Link href="/pricing" className="line-link">See the website packages <ArrowUpRight size={15} aria-hidden="true" /></Link></div><ExpressEnquiryForm /></div></section>
    </main>
  )
}

export function ContactPage({ service, packageName }: { service?: string; packageName?: string }) {
  return <main><PageIntro eyebrow="South Africa / online" title="Tell us what you’re looking to build." description="Share a little about your business and what you need from your website. We’ll use that to begin a useful conversation about fit, scope and next steps." /><section className="section-pad"><div className="wrap form-layout"><div><span className="eyebrow">What happens next</span><h2 className="section-title">A few details help us get started.</h2><p className="body-copy">No need to have every answer yet. Tell us where you are and what you want the website to help you do. We respond within one business day; WhatsApp is fastest.</p><a className="line-link" href={createWhatsAppUrl()} target="_blank" rel="noreferrer" data-button-location="contact">Chat on WhatsApp <ArrowUpRight size={15} aria-hidden="true" /></a></div><EnquiryForm initialService={service} initialPackage={packageName} /></div></section></main>
}

export function FAQPage() {
  const faqs = [
    ['How much does a website cost?', 'The Essential website package starts at R7,700. Larger sites, e-commerce, integrations and strategy are quoted against the agreed scope.'],
    ['How long does a website take?', 'Eligible projects can take 3–5 days once scope, the initial payment and required content are confirmed. Larger projects, custom integrations, late content and delayed feedback can extend the timeline.'],
    ['Do you provide copywriting?', 'SihleB can help structure and refine supplied content. Full copywriting and photography can be added where needed and scoped separately.'],
    ['Will my website be SEO-friendly?', 'Websites include technical SEO foundations. Ongoing search growth also requires useful content, authority and continual optimisation; rankings are not guaranteed.'],
    ['Can I host elsewhere?', 'Yes. SihleB hosting gives you one point of contact for performance, security and support, but you are not locked into it.'],
    ['What happens after launch?', 'You receive handover support. Hosting, maintenance and growth support can be discussed for the requirements of your website.'],
    ['Where is SihleB based, and where do you work?', 'SihleB Digital Studio is based in Gauteng and works remotely with businesses throughout South Africa. The city pages describe remote service coverage, not physical offices or branches.'],
    ['Are you VAT registered?', 'No. SihleB Digital Studio is not VAT registered, so VAT is not added.'],
  ]
  const faqStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
  return <main><JsonLd data={faqStructuredData} /><PageIntro eyebrow="Good to know" title="Website design, hosting and support FAQs." description="The practical details on timing, pricing and ongoing support, all in one place." /><section className="section-pad"><div className="wrap faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section><CTA /></main>
}

export function InsightsPage() {
  return <main><PageIntro eyebrow="Insights / resources" title="Website planning, SEO and hosting insights." description="Practical notes on website planning, launch timing, pricing, search and ongoing care for South African businesses." /><section className="section-pad"><div className="wrap insight-grid">{localInsights.length ? localInsights.map((entry) => <article className="insight-card" key={entry.slug}><span className="eyebrow">{entry.category}</span><h2>{entry.title}</h2><p>{entry.description}</p><Link className="line-link" href={`/insights/${entry.slug}`}>Read the article <ArrowUpRight size={15} aria-hidden="true" /></Link></article>) : <p className="body-copy">No articles are currently published.</p>}</div></section><CTA /></main>
}

const privacySections = [
  {
    heading: 'Who we are',
    paragraphs: [
      'SihleB Digital Studio is a division of NMAS INNOVATIONS (Pty) Ltd, registration number 2023/727067/07. Contact email details for SihleB and the Information Officer have been omitted from this local preview.',
      'Our Information Officer is Mzoxolo Beqezi, appointed on 10 May 2023 and registered with the Information Regulator of South Africa (registration number 2026-069307) for NMAS Innovations (Pty) Ltd, of which SihleB Digital Studio is a division.',
    ],
  },
  {
    heading: 'Information we collect',
    paragraphs: [
      'When you submit an enquiry, we may collect your name, email address, phone number, website URL, service interest, message, budget or package selection, and the request details needed to handle your submission.',
      'When analytics is enabled after your consent, we may collect technical data about your visit and interactions with the website. We do not use enquiry form fields in analytics events.',
    ],
  },
  {
    heading: 'How we use information',
    paragraphs: [
      'We use personal information to respond to enquiries, prepare quotations, deliver and support websites, and measure website performance. We do not sell personal information.',
    ],
  },
  {
    heading: 'Service providers',
    paragraphs: [
      'We use Resend to deliver enquiry emails, Upstash to apply rate limits and prevent reuse of security-check tokens, Google Analytics when you accept analytics cookies, Cloudflare for security, delivery and Turnstile security checks, and our hosting provider. Enquiry submissions are not stored in an application database. We also use local HTML signal assessment when you submit a website for a free check. We use Cloudflare Turnstile on our forms to help prevent spam and abuse; Cloudflare may process technical information from your browser for this purpose.',
      'For the Website Check, the URL you submit, after its query string and fragment are removed, is processed by the website’s checker, which retrieves public HTML and evaluates the listed HTML and connection checks. It makes HTTP or HTTPS GET requests, revalidates each redirect destination, follows at most three redirects, has a 10-second timeout and a 2 MiB response limit. It does not call Google PageSpeed Insights, execute the page’s JavaScript or download its assets.',
      'The application does not persist the submitted URL or audit results as an application record, or include them in Google Analytics events. The checker does not read visitor IP addresses for rate limiting; it applies an in-memory limit of 30 requests per hour and two concurrent requests per application process. These limits reset on process restart and are not shared across instances. Hosting and network providers may process IP addresses or other technical request information; their logging and retention depend on provider configuration and are not established by this checker.',
      'The results page can open WhatsApp with a prefilled draft containing the final audited URL and, when available, its score. The checker does not send the draft; you can review or edit it and choose whether to send it in WhatsApp.',
      'Some of our service providers may process information outside South Africa; we take reasonable steps to ensure it is protected.',
    ],
  },
  {
    heading: 'Retention',
    paragraphs: [
      'Enquiry submissions are delivered to SihleB by email when delivery is configured and are not stored in an application database. Email retention depends on the recipient mailbox handling. Client and billing records are kept for as long as the law requires.',
    ],
  },
  {
    heading: 'Your rights under POPIA',
    paragraphs: [
      'You may request access to your personal information, request correction or deletion, or object to its processing. You may also lodge a complaint with the Information Regulator of South Africa.',
      'Contact details for submitting rights requests have been omitted from this local preview.',
    ],
  },
  {
    heading: 'Cookies and analytics',
    paragraphs: [
      <>See our <Link href="/cookie-policy">Cookie Policy</Link> for details about essential storage and Google Analytics consent.</>,
    ],
  },
]

export function LegalPage({ page }: { page: 'privacy-policy' | 'terms' | 'cookie-policy' }) {
  const title = page === 'privacy-policy' ? 'Privacy Policy' : page === 'terms' ? 'Terms of Service' : 'Cookie Policy'
  const description = page === 'privacy-policy'
    ? 'How SihleB handles personal information and privacy rights.'
    : page === 'terms'
      ? 'The published commercial and project terms for SihleB services.'
      : 'How essential storage and optional analytics are described on the live website.'
  const sections = page === 'privacy-policy' ? privacySections : page === 'terms' ? [
    {
      heading: 'Scope and quotations',
      paragraphs: [
        'Services are supplied according to the agreed project scope and quotation. Eligible website projects may be completed within 3–5 days once scope, initial payment and required content are confirmed.',
        'Changes requested after launch are quoted before work begins unless they are already covered by an agreed support plan.',
      ],
    },
    {
      heading: 'Pricing and payment',
      paragraphs: [
        'Prices are stated in South African rand (ZAR). SihleB Digital Studio is not VAT registered.',
        'A 50% deposit is required to start a project. The balance is confirmed in each written quote.',
        'Cancellation, refund and change terms for each project are set out in the written quote or agreement for that project.',
      ],
    },
    {
      heading: 'Hosting, domain and email',
      paragraphs: [
        'Eligible website packages include 12 months of managed hosting, one .co.za domain registration for the first year, and three business email accounts for the first 12 months.',
        'After the first year, hosting renews at R149.99 per month. After the first year, business email renews at R35.99 per mailbox per month (three mailboxes: R107.97 per month). The client pays the domain renewal fee.',
      ],
    },
    {
      heading: 'Content and hosting access',
      paragraphs: [
        'The client owns their website content and may move their hosting to another provider at any time.',
      ],
    },
    {
      heading: 'Liability and governing law',
      paragraphs: [
        'Our liability is governed by the written agreement for each project and applicable South African law.',
        'These terms are governed by the laws of the Republic of South Africa.',
      ],
    },
  ] : [
    {
      heading: 'Essential storage',
      paragraphs: [
        'Your analytics choice is saved in this browser as accepted or rejected, using local storage with a session-storage copy. It contains no personal information and is used only to remember your preference.',
        'Essential website functionality continues to work if you reject analytics.',
      ],
    },
    {
      heading: 'Google Analytics',
      paragraphs: [
        'Google Analytics 4 is loaded only after you explicitly accept analytics, and only on the canonical production host, sihleb.co.za, when its measurement ID is configured. It does not load on the local preview or test.sihleb.co.za.',
        'Analytics is not loaded and no analytics events are sent before you accept. If you reject, or later change your choice to rejected, analytics is stopped. You can continue to use the website normally.',
        'Google Analytics may use measurement cookies after consent. Changing your choice to rejected stops this website from using analytics, but may not remove Google Analytics cookies already stored in your browser; you can clear those through your browser settings.',
        'Analytics events may include the page path, broad service category, package name and CTA location. They do not include enquiry form values, names, email addresses, telephone numbers, WhatsApp message text or uploaded filenames.',
        'Contact and Express forms send validated enquiry details to the server. When email delivery is configured, Resend delivers them to SihleB; submissions are not stored in an application database. A test-mode response is a mock and does not send email. Names, email addresses, telephone numbers and message contents are not sent to Google Analytics.',
      ],
    },
    {
      heading: 'Security checks',
      paragraphs: [
        'Cloudflare Turnstile protects the Contact and Express forms. The server verifies each challenge before processing an enquiry, and a challenge token cannot be reused.',
      ],
    },
    {
      heading: 'Changing your choice',
      paragraphs: [
        'Use the Cookie settings button to reopen your choice. You can accept or reject analytics at any time; the preference remains in this browser until you change it or clear browser storage.',
      ],
    },
  ]
  return <main><PageIntro eyebrow="SihleB Digital Studio" title={title} description={description} /><section className="section-pad"><div className="wrap legal-content"><p className="fine-print">Last updated: 22 December 2026.</p><p className="fine-print" role="note">Form delivery is available only when server-side email, rate limiting and security-check services are configured. If the service is unavailable, the form will say so; a test-mode response does not send an email. Enquiry details are not stored in an application database. Google Analytics is active only on the canonical production host and after consent.</p>{sections.map(({ heading, paragraphs }) => <section key={heading}><h2>{heading}</h2>{paragraphs.map((paragraph, index) => <p key={`${heading}-${index}`}>{paragraph}</p>)}</section>)}</div></section></main>
}

export function ResourcePage({ slug }: { slug: string }) {
  const resource = localResources[slug]
  if (!resource) notFound()

  const path = `/${slug}`
  const { title, category, description } = resource
  const breadcrumbs: BreadcrumbItem[] = slug === 'web-design-south-africa'
    ? [{ name: 'Home', path: '/' }, { name: title, path }]
    : slug.startsWith('web-design-')
      ? [{ name: 'Home', path: '/' }, { name: 'South Africa', path: '/web-design-south-africa' }, { name: title, path }]
      : [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: title, path }]
  const serviceStructuredData = createServiceStructuredData({ slug, title, description })

  return (
    <main>
      <JsonLd data={createBreadcrumbStructuredData(breadcrumbs)} />
      {serviceStructuredData && <JsonLd data={serviceStructuredData} />}
      <PageIntro eyebrow={category} title={title} description={description} breadcrumbs={breadcrumbs} />
      <section className="section-pad"><div className="wrap rich-content">{resource.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}{slug === 'web-design-south-africa' && <p><Link href="/service-areas">Browse all nine provincial service areas <ArrowUpRight size={15} aria-hidden="true" /></Link></p>}</div></section>
      {slug === 'web-design-south-africa' && <RegionalPricingSummary />}
      <CTA title="Planning a website for your business?" label="Discuss your project" />
    </main>
  )
}
