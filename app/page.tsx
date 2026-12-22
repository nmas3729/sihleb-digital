import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { ProjectShowcase } from '@/components/project-showcase'
import { GoogleReviews } from '@/components/google-reviews'
import { JsonLd } from '@/components/json-ld'
import { createPageMetadata, DEFAULT_DESCRIPTION, SITE_URL } from '@/lib/seo'

const services = ['Website design and redesign', 'Web development', 'E-commerce websites', 'Hosting, maintenance and business email', 'SEO and website optimisation', 'Custom software and web applications']
const plans = [['Essential', 'R7,700'], ['Launch', 'R13,700'], ['Growth', 'R18,500'], ['Signature', 'R32,000+']]
const serviceAreas = [
  ['All provinces and cities', '/service-areas'],
  ['South Africa', '/web-design-south-africa'],
  ['Ekurhuleni', '/web-design-ekurhuleni'],
  ['Johannesburg', '/web-design-johannesburg'],
  ['Pretoria', '/web-design-pretoria'],
  ['Cape Town', '/web-design-cape-town'],
  ['Durban / eThekwini', '/web-design-durban'],
  ['Gqeberha / Nelson Mandela Bay', '/web-design-gqeberha'],
  ['Bloemfontein / Mangaung', '/web-design-bloemfontein'],
] as const

export const metadata = createPageMetadata({
  title: 'Web Design, Development and Hosting',
  description: DEFAULT_DESCRIPTION,
  path: '/',
})

const homeServiceStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE_URL}/#website-services`,
  name: 'Website design, development, e-commerce and support',
  serviceType: 'Website design and development',
  description: DEFAULT_DESCRIPTION,
  provider: { '@id': `${SITE_URL}/#organization` },
  areaServed: { '@type': 'Country', name: 'South Africa' },
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeServiceStructuredData} />
      <main>
      <section className="dark-section hero-section"><div className="wrap hero-layout">
        <div><span className="eyebrow brand-accent">Digital studio</span><h1 className="display text-balance font-serif">Your Website Should Make You Money—Not Just Look Pretty.</h1><p className="hero-copy">Beautiful websites, reliable hosting and ongoing support — without the technical headache.</p><p className="hero-detail">Working remotely nationwide, we shape each website around a clear route from first visit to customer enquiry.</p><div className="hero-actions"><Link href="/contact" className="btn">Discuss a website project <ArrowUpRight size={16} aria-hidden="true" /></Link><Link href="/work" className="btn btn-outline">See client work <ArrowRight size={16} aria-hidden="true" /></Link></div><Link href="/pricing" className="hero-pricing-link" data-analytics-event="pricing_page_link">View website pricing</Link></div>
        <div className="hero-note"><span className="eyebrow brand-accent">Design / develop / host / support</span><p>One team. One point of contact.</p><span>Eligible websites · 3–5 days*</span></div>
      </div><div className="wrap hero-bottom"><span>Strategy before pixels</span><span>*Once scope, initial payment and required content are confirmed</span></div></section>

      <section className="section-pad"><div className="wrap about-grid"><span className="eyebrow">Your website should do more</span><div><h2 className="section-title font-serif">Explain what you do. Build confidence quickly. Make the next step clear.</h2><p className="body-copy">SihleB brings strategy, design, development, SEO foundations, hosting and ongoing support together, so your website works as part of the business rather than becoming another task to manage.</p><Link href="/about" className="line-link">Meet the studio <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div></section>

      <section className="dark-section work-preview-section"><div className="wrap section-heading"><div><span className="eyebrow brand-accent">Selected client work</span><h2 className="section-title font-serif">Built for real businesses.</h2></div><Link href="/work" className="line-link brand-accent">View All Projects <ArrowUpRight size={15} aria-hidden="true" /></Link></div><ProjectShowcase limit={5} /></section>

      <GoogleReviews />

      <section className="section-pad"><div className="wrap service-home-grid"><div><span className="eyebrow">The SihleB approach</span><h2 className="section-title font-serif">The right things.<br />Done well.</h2><p className="body-copy">Direct communication, considered design and dependable support from first conversation to long-term website care.</p><Link href="/services" className="line-link">Explore all services <ArrowUpRight size={15} aria-hidden="true" /></Link><p><Link href="/industries" className="line-link">Website planning by industry <ArrowUpRight size={15} aria-hidden="true" /></Link></p></div><div className="service-index">{services.map((service, index) => <Link href="/services" key={service}><span className="font-mono">0{index + 1}</span><span>{service}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>)}</div></div></section>

      <section className="section-pad"><div className="wrap service-area-grid"><div><span className="eyebrow">Where we work</span><h2 className="section-title font-serif">Based in Gauteng. Serving South Africa remotely.</h2><p className="body-copy">SihleB works with businesses throughout the country. These service-area pages describe remote coverage; they do not represent offices or branches in those cities.</p></div><nav className="service-area-links" aria-label="South African service areas">{serviceAreas.map(([label, href]) => <Link href={href} key={href}>{label}<ArrowUpRight size={14} aria-hidden="true" /></Link>)}</nav></div></section>

      <section className="express-band"><div className="wrap express-band-inner"><div><span className="eyebrow">A focused way to get online</span><h2 className="section-title font-serif">Meet SihleB Express.</h2><p>A landing page with a defined in-house layout. Your brand, supplied content and a clear way for customers to contact you.</p></div><div className="express-price"><span>From</span><strong>R4,200</strong><Link href="/express" className="line-link">Explore SihleB Express <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div></section>

      <section className="section-pad"><div className="wrap pricing-home"><div><span className="eyebrow">Clear investment</span><h2 className="section-title font-serif">Know what to expect before we begin.</h2><p className="body-copy">Final scope and requirements determine the right package and written proposal.</p><Link href="/pricing" className="line-link">Full packages and conditions <ArrowUpRight size={15} aria-hidden="true" /></Link></div><div className="price-list">{plans.map(([name, price]) => <div key={name}><span>{name}</span><strong>{price}</strong></div>)}<p>Qualifying packages include first-year managed hosting, one .co.za domain registration and three business email accounts. Terms apply.</p></div></div></section>

      <section className="dark-section section-pad"><div className="wrap about-grid"><div><span className="eyebrow brand-accent">From “we should” to “we’re live”</span><h2 className="section-title font-serif">A good process. No mystery.</h2></div><div className="process-list">{[['A good conversation','Understand your business and goals.'],['A clear direction','Agree the scope, content and priorities.'],['A first impression','Shape structure and visual direction.'],['The build','Develop, review and refine the agreed work.'],['The handover','Complete launch checks and share access.'],['A long-term home','Hosting, maintenance and practical support.']].map(([title, text], index) => <article key={title}><span className="font-mono">0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>

      <section className="section-pad"><div className="wrap about-grid"><div><span className="eyebrow">Website care</span><h2 className="section-title font-serif">A better home for your website.</h2></div><div><p className="body-copy">Launch day is not the finish line. Qualifying packages include 12 months of managed hosting, SSL and daily backups. Hosting renews at R149.99/month after the included period; business email renews at R35.99 per mailbox/month, and the client pays the domain renewal.</p><ul className="service-checks"><li><Check size={16} aria-hidden="true" />Reliable hosting and SSL</li><li><Check size={16} aria-hidden="true" />Daily backups and security monitoring</li><li><Check size={16} aria-hidden="true" />A real person for updates and support</li></ul><Link href="/services" className="line-link">Hosting and support details <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div></section>

      <section className="section-pad faq-home"><div className="wrap about-grid"><div><span className="eyebrow">Good to know</span><h2 className="section-title font-serif">Clear answers, before we start.</h2><Link href="/faq" className="line-link">All frequently asked questions <ArrowUpRight size={15} aria-hidden="true" /></Link></div><div className="faq-list compact-faq"><details><summary>How long does a website take?</summary><p>Eligible projects can be completed in 3–5 days once scope, initial payment and required content are ready. Larger projects and custom integrations may take longer.</p></details><details><summary>Can I host elsewhere?</summary><p>Yes. SihleB hosting gives you one point of contact, but you can move your website to another provider.</p></details><details><summary>Where is SihleB based, and where do you work?</summary><p>SihleB Digital Studio is based in Gauteng and works remotely with businesses throughout South Africa.</p></details></div></div></section>

      <section className="section-pad"><div className="wrap cta-panel"><div><span className="eyebrow">Make the next move</span><h2>Your business deserves a better home on the web.</h2></div><Link href="/contact" className="btn">Let’s talk <ArrowUpRight size={16} aria-hidden="true" /></Link></div></section>
    </main>
    </>
  )
}
