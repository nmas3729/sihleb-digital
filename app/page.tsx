import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ProjectShowcase } from '@/components/project-showcase'
import { JsonLd } from '@/components/json-ld'
import { createPageMetadata, SITE_URL } from '@/lib/seo'

const challenges = [
  ['01', 'Your website does not feel trustworthy.', 'A clear, professional first impression helps visitors understand what your business does.'],
  ['02', 'Nobody maintains or looks after it.', 'Hosting, Website Care and support matter after the website goes live.'],
  ['03', 'Your previous developer disappeared.', 'A direct relationship with the team looking after your website gives you a clear contact point.'],
] as const

const processSteps = [
  ['01', 'Enquire', 'Tell us about your business and what you need from your website.'],
  ['02', 'Agree on scope and plan', 'We confirm the agreed plan, scope and deliverables before work begins.'],
  ['03', 'You supply your website content', 'Your text, logo and other required content are supplied by you.'],
  ['04', 'SihleB designs and builds', 'We design and develop the website to the agreed scope.'],
  ['05', 'SihleB looks after your website', 'We host, maintain and support it while your managed plan is active.'],
] as const

export const metadata = createPageMetadata({
  title: 'Managed Website Plans in South Africa',
  description: 'Managed website plans for South African service businesses, with professional design, hosting, Website Care and ongoing support.',
  path: '/',
})

const homeServiceStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE_URL}/#website-services`,
  name: 'Managed website design, hosting and support',
  serviceType: 'Managed website plans',
  description: 'Managed website plans for South African service businesses, with professional design, hosting, Website Care and ongoing support.',
  provider: { '@id': `${SITE_URL}/#organization` },
  areaServed: { '@type': 'Country', name: 'South Africa' },
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeServiceStructuredData} />
      <main>
      <section className="dark-section hero-section"><div className="wrap hero-layout">
        <div><span className="eyebrow brand-accent">Managed website plans · South Africa</span><h1 className="display text-balance font-serif">Your Website Should Make You Money—Not Just Look Pretty.</h1><p className="hero-copy">For established South African service businesses already trading, SihleB designs, hosts and looks after professional websites through managed plans.</p><p className="hero-detail">Essential is the recommended starting point for businesses that want monthly improvements and a designer on call.</p><div className="hero-actions"><Link href="/express" className="btn">Explore Managed Website Plans <ArrowUpRight size={16} aria-hidden="true" /></Link><Link href="/work" className="btn btn-outline">See client work <ArrowRight size={16} aria-hidden="true" /></Link></div></div>
        <div className="hero-note"><span className="eyebrow brand-accent">Design / develop / host / support</span><p>One team. One point of contact.</p><span>Website Care while your managed plan is active</span></div>
      </div><div className="wrap hero-bottom"><span>For established service businesses</span><span>Based in Gauteng · Serving South Africa remotely</span></div></section>

      <section className="dark-section section-pad"><div className="wrap about-grid"><div><span className="eyebrow brand-accent">The challenges</span><h2 className="section-title font-serif">A website should build trust and stay looked after.</h2></div><div className="process-list">{challenges.map(([number, title, description]) => <article key={number}><span className="font-mono">{number}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></div></section>

      <section className="section-pad"><div className="wrap about-grid"><div><span className="eyebrow">One connected service</span><h2 className="section-title font-serif">Design, development, hosting and care—together.</h2></div><div><p className="body-copy">For South African service businesses, SihleB connects website design and development with managed hosting, Website Care and ongoing support. SEO foundations help the right customers find your business, without promises of rankings.</p><Link href="/services" className="line-link">Explore the connected service <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div></section>

      <section className="section-pad section-muted"><div className="wrap"><div className="section-heading"><div><span className="eyebrow">Managed website plans</span><h2 className="section-title font-serif">A professional website, looked after over time.</h2></div></div><div className="managed-plan-cards">
        <article className="pricing-card managed-plan-card managed-plan-featured"><span className="eyebrow brand-accent">Recommended</span><h3 className="eyebrow">Essential</h3><p className="pricing-price">R950<span className="price-unit">/month</span></p><p className="service-copy">Express keeps a simple site online. If you want monthly improvements and a designer on call, that&apos;s Essential.</p></article>
        <article className="pricing-card managed-plan-card"><span className="eyebrow">Entry plan</span><h3 className="eyebrow">Express</h3><p className="pricing-price">R450<span className="price-unit">/month</span></p><p className="service-copy">A fixed-scope, single-page website using a predefined in-house layout.</p></article>
      </div><div className="section-heading"><Link href="/express" className="btn">Explore Managed Website Plans <ArrowUpRight size={16} aria-hidden="true" /></Link></div><p className="fine-print"><Link href="/express" className="line-link">Launch, Growth and Signature managed plans are also available. <ArrowUpRight size={15} aria-hidden="true" /></Link></p></div></section>

      <section className="dark-section section-pad"><div className="wrap about-grid"><div><span className="eyebrow brand-accent">How it works</span><h2 className="section-title font-serif">A clear route from enquiry to ongoing care.</h2></div><div className="process-list">{processSteps.map(([number, title, description]) => <article key={number}><span className="font-mono">{number}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div></div></section>

      <section className="section-pad"><div className="wrap about-grid"><div><span className="eyebrow">Why SihleB</span><h2 className="section-title font-serif">A direct relationship, with clear scope and expectations.</h2></div><div className="body-copy"><p>SihleB Digital Studio is a division of NMAS Innovations (Pty) Ltd. Based in Gauteng, SihleB works remotely with businesses throughout South Africa.</p><p>Plan scope, pages, features, design requirements and deliverables are agreed before development begins. Monthly website changes and support have defined, limited allowances for the selected plan; they are not unlimited.</p></div></div></section>

      <section className="section-pad section-muted"><div className="wrap about-grid"><div><span className="eyebrow">Industries and local businesses</span><h2 className="section-title font-serif">Websites for service businesses across South Africa.</h2></div><div><ul className="plain-list"><li>Trades and field services</li><li>Health and wellness, including <Link href="/industries/beauty-wellness" className="line-link">beauty and wellness businesses</Link></li><li>Professional services</li><li>Local services</li><li>Simple hospitality websites, including <Link href="/industries/travel-tourism" className="line-link">travel and tourism</Link></li></ul><Link href="/industries" className="line-link">Explore selected industry website planning <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div></section>

      <section className="dark-section work-preview-section"><div className="wrap section-heading"><div><span className="eyebrow brand-accent">Selected client work</span><h2 className="section-title font-serif">Built for real businesses.</h2></div><Link href="/work" className="line-link brand-accent">View All Projects <ArrowUpRight size={15} aria-hidden="true" /></Link></div><ProjectShowcase limit={5} /></section>

      <section className="section-pad faq-home"><div className="wrap about-grid"><div><span className="eyebrow">Good to know</span><h2 className="section-title font-serif">Clear answers, before we start.</h2><Link href="/faq" className="line-link">All frequently asked questions <ArrowUpRight size={15} aria-hidden="true" /></Link></div><div className="faq-list compact-faq">
        <details><summary>What is the difference between Essential and Express?</summary><p>Express keeps a simple site online. If you want monthly improvements and a designer on call, that&apos;s Essential.</p></details>
        <details><summary>Who supplies website content?</summary><p>Website content and copywriting are supplied by the client. If you need SihleB to develop or write your website content, this can be arranged at an additional cost.</p></details>
        <details><summary>Is hosting and business email included?</summary><p>Hosting and business email are included while your managed plan is active.</p></details>
        <details><summary>When does website delivery take place?</summary><p><strong>Express:</strong> 1–2 days after payment and all required content, logo and contact details are received. <strong>Essential:</strong> 3–5 days after required content and initial payment are received.</p></details>
        <details><summary>Are monthly changes and support unlimited?</summary><p>No. Monthly website changes and customer support are included within defined, limited allowances for the selected plan.</p></details>
      </div></div></section>

      <section className="section-pad"><div className="wrap cta-panel"><div><span className="eyebrow">Recommended starting point</span><h2>Essential — R950/month</h2><p className="body-copy">A managed website for businesses that want monthly improvements and ongoing support.</p></div><Link href="/express" className="btn">Explore Managed Website Plans <ArrowUpRight size={16} aria-hidden="true" /></Link></div><div className="wrap"><p className="fine-print"><Link href="/pricing" className="line-link">Prefer a conventional project? See our website packages.</Link></p></div></section>
    </main>
    </>
  )
}
