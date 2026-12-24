import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Script from 'next/script'
import { HomepageBento, HomepageExperience } from '@/components/homepage-experience'
import { ProjectShowcase } from '@/components/project-showcase'
import { JsonLd } from '@/components/json-ld'
import { homepageProjects } from '@/lib/site-content'
import styles from '@/components/homepage-experience.module.css'
import { createPageMetadata, SITE_URL } from '@/lib/seo'

const challenges = [
  ['01', 'The website does not feel trustworthy.'],
  ['02', 'Nobody maintains or looks after it.'],
  ['03', 'The previous developer is no longer available.'],
] as const

const studioResponses = [
  ['01', 'A professional, custom-built presentation of the business.'],
  ['02', 'Managed hosting, Website Care and ongoing support.'],
  ['03', 'Clear communication with the people looking after the website.'],
] as const

const processSteps = [
  ['01', 'Enquire and agree', 'Choose an appropriate plan and confirm the project scope and deliverables.'],
  ['02', 'Supply content and build', 'You provide the content, logo and business information. SihleB designs and builds to the agreed plan.'],
  ['03', 'Launch and manage', 'The website goes live. Hosting, Website Care and support continue while the managed plan is active.'],
] as const

export const metadata = createPageMetadata({
  title: 'Managed Website Plans in South Africa',
  description: 'Managed website plans for established South African service businesses, with custom website design, hosting, Website Care and ongoing support.',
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
      <Script
        id="trustindex-loader"
        src="https://cdn.trustindex.io/loader.js?1d2fb2088b7237216c76218701b"
        strategy="afterInteractive"
      />
      <main>
        <section className={`dark-section hero-section ${styles.heroAtmosphere}`}>
          <div className="wrap hero-layout">
            <div className={styles.heroCopy}>
              <span className="eyebrow brand-accent">Custom-built websites. Professionally managed.</span>
              <h1 className="display text-balance font-serif">Your Website Should Make You Money—Not Just Look Pretty.</h1>
              <p className="hero-copy">We design and custom-build professional websites, then provide managed hosting, Website Care and ongoing support for established South African service businesses. Help your customers trust your business, understand your services and get in touch.</p>
              <div className={styles.heroActions}>
                <Link href="/express" className="btn">Explore Managed Website Plans <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <p className={styles.heroRecommendation}><strong>Essential — R950/month</strong><span>· Recommended starting point</span></p>
                <a className={styles.googleTrust} href="https://www.google.com/maps/contrib/112822725102216966942/reviews?hl=en-GB" target="_blank" rel="noreferrer" aria-label="Google rating: 5.0 out of 5 based on 2 reviews. Read Google reviews (opens in a new tab)">
                  <Image src="/images/google-reviews-mark.png" alt="" width={270} height={144} sizes="76px" />
                  <span className={styles.googleTrustDetails}>
                    <span><strong>5.0/5</strong> · 2 Google reviews</span>
                  </span>
                </a>
                <Link href="/work" className={`line-link brand-accent ${styles.heroWorkLink}`}>See Client Work <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </div>
            <HomepageExperience />
          </div>
          <div className="wrap hero-bottom"><span>For established service businesses</span><span>Based in Gauteng · Serving South Africa remotely</span></div>
        </section>

        <section className={`section-pad ${styles.challengeSection}`} aria-labelledby="challenge-title">
          <div className="wrap">
            <header className={styles.challengeHeader}>
              <span className="eyebrow">A better-supported website</span>
              <h2 id="challenge-title" className="section-title font-serif">Common website frustrations—and a practical way forward.</h2>
            </header>
            <div className={styles.challengeGrid}>
              <article className={styles.challengeCard}>
                <span className="eyebrow">What businesses run into</span>
                <h3>It should be easier to trust and manage your website.</h3>
                <ol>{challenges.map(([number, text]) => <li key={number}><span>{number}</span><strong>{text}</strong></li>)}</ol>
              </article>
              <article className={`${styles.challengeCard} ${styles.challengeResponse}`}>
                <span className="eyebrow brand-accent">The SihleB approach</span>
                <h3>A considered build, with a team behind it.</h3>
                <ol>{studioResponses.map(([number, text]) => <li key={number}><span>{number}</span><strong>{text}</strong></li>)}</ol>
              </article>
            </div>
          </div>
        </section>

        <HomepageBento />

        <section className={`section-pad ${styles.industrySection}`} aria-labelledby="industry-title">
          <div className="wrap">
            <div className={styles.industryIntro}>
              <div><span className="eyebrow">Who we work with</span><h2 id="industry-title" className="section-title font-serif">Websites for service businesses across South Africa.</h2></div>
              <div>
                <p className={styles.industryCopy}>SihleB works with established businesses that need a professional website, a clear scope and support after launch—from local services to specialist teams.</p>
                <ul className={styles.industryTags}>
                  <li>Trades</li>
                  <li>Health &amp; Wellness</li>
                  <li>Professional Services</li>
                  <li>Local Services</li>
                  <li>Simple Hospitality</li>
                </ul>
                <div className={styles.industryLinks}>
                  <Link href="/industries/beauty-wellness" className="line-link">Beauty and wellness planning <ArrowUpRight size={14} aria-hidden="true" /></Link>
                  <Link href="/industries/travel-tourism" className="line-link">Travel and tourism planning <ArrowUpRight size={14} aria-hidden="true" /></Link>
                  <Link href="/industries" className="line-link">All selected industries <ArrowUpRight size={14} aria-hidden="true" /></Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="dark-section work-preview-section" aria-labelledby="work-title">
          <div className="wrap section-heading">
            <div><span className="eyebrow brand-accent">Selected client work and related company</span><h2 id="work-title" className="section-title font-serif">Built for real businesses.</h2></div>
            <Link href="/work" className="line-link brand-accent">See Client Work <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <ProjectShowcase projects={homepageProjects} />
        </section>

        <section className="section-pad" aria-labelledby="clients-say-title">
          <div className="wrap">
            <div className="section-heading">
              <h2 id="clients-say-title" className="section-title font-serif">
                What Our Clients Say
              </h2>
              <p>
                Real feedback from customers who have worked with SihleB Digital Studio.
              </p>
            </div>
            <div className="trustindex-widget"
              data-src="https://cdn.trustindex.io/loader.js?1d2fb2088b7237216c76218701b"
            />
          </div>
        </section>

        <section className="section-pad section-muted" aria-labelledby="managed-plans-title">
          <div className="wrap">
            <div className="section-heading">
              <div><span className="eyebrow">Managed website plans</span><h2 id="managed-plans-title" className="section-title font-serif">A professional website, looked after over time.</h2></div>
            </div>
            <div className={`managed-plan-cards ${styles.homePlanCards}`}>
              <article className={`pricing-card managed-plan-card managed-plan-featured ${styles.essentialCard}`}>
                <span className={`eyebrow ${styles.recommendedLabel}`}>Recommended</span>
                <h3 className="eyebrow">Essential</h3>
                <p className="pricing-price">R950<span className="price-unit">/month</span></p>
                <p className="service-copy">Custom designed and built for your business, then hosted and looked after.</p>
                <p className="service-copy">Monthly website improvements and designer access, subject to the plan’s defined allowances.</p>
                <Link href="/express#essential" className={`line-link ${styles.planLink}`}>Explore Essential <ArrowUpRight size={15} aria-hidden="true" /></Link>
              </article>
              <article className={`pricing-card managed-plan-card ${styles.expressCard}`}>
                <span className="eyebrow">Entry-level fixed scope</span>
                <h3 className="eyebrow">Express</h3>
                <p className="pricing-price">R450<span className="price-unit">/month</span></p>
                <p className="service-copy">A fixed-scope, single-page website, custom built on SihleB’s in-house layout. Personalised with your logo, colours, copy and photos—not a bought template.</p>
                <Link href="/express" className={`line-link ${styles.planLink}`}>See the plan details <ArrowUpRight size={15} aria-hidden="true" /></Link>
              </article>
            </div>
            <p className={styles.planAvailability}>Launch and Growth are available monthly with scope agreed; Signature is custom. <Link href="/express" className="line-link">Compare managed plans</Link></p>
            <p className={styles.onceOffLink}><Link href="/pricing" className="line-link">Prefer a conventional once-off project? See website packages.</Link></p>
          </div>
        </section>

        <section className={`section-pad ${styles.processSection}`} aria-labelledby="process-title">
          <div className="wrap">
            <div className={styles.processIntro}>
              <div><span className="eyebrow brand-accent">A clear process</span><h2 id="process-title" className="section-title font-serif">From an agreed plan to a website that’s looked after.</h2></div>
              <p>Content, scope and responsibilities are confirmed before the build begins.</p>
            </div>
            <ol className={styles.processSteps}>
              {processSteps.map(([number, title, description]) => <li key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></li>)}
            </ol>
          </div>
        </section>

        <section className={`section-pad ${styles.faqSection}`} aria-labelledby="faq-title">
          <div className="wrap about-grid">
            <div><span className="eyebrow">Good to know</span><h2 id="faq-title" className="section-title font-serif">Clear answers, before we start.</h2><Link href="/faq" className="line-link">All frequently asked questions <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
            <div className="faq-list compact-faq">
              <details><summary>What is the difference between Essential and Express?</summary><p>Essential is custom designed and built for your business, then hosted and looked after, with defined monthly improvements and designer access. Express is a fixed-scope, one-page website custom built on SihleB’s in-house layout.</p></details>
              <details><summary>Are SihleB websites custom built?</summary><p>Yes. Every SihleB website is custom built by us. Express follows a predefined in-house layout that is personalised with your logo, colours, copy and photos.</p></details>
              <details><summary>Who supplies website content?</summary><p>You supply the website text, logo, photos and other required business information. Copywriting can be arranged at an additional cost.</p></details>
              <details><summary>Are hosting and business email included?</summary><p>Hosting and business email are included while your managed plan is active.</p></details>
              <details><summary>When does website delivery take place?</summary><p>Express is typically delivered in 1–2 days once payment and all required content, logo and contact details are received. Essential is typically 3–5 days after the required content and initial payment are received. Scope and readiness affect timing.</p></details>
              <details><summary>Are monthly changes and support unlimited?</summary><p>No. Monthly website improvements and support have defined allowances for the selected plan; they are not unlimited.</p></details>
            </div>
          </div>
        </section>

        <section className={`section-pad ${styles.finalConversion}`} aria-labelledby="final-conversion-title">
          <div className={`wrap ${styles.finalConversionInner}`}>
            <div>
              <span className="eyebrow">Essential is the recommended starting point · R950/month</span>
              <h2 id="final-conversion-title">Ready to give your business a more professional online presence?</h2>
              <p>Explore managed website plans for a custom-built website, hosting and ongoing care—with scope and responsibilities agreed before work begins.</p>
            </div>
            <Link href="/express" className="btn">Explore Managed Website Plans <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className={`wrap ${styles.finalLinks}`}><Link href="/pricing" className="line-link">Prefer a conventional project? See our once-off packages.</Link></div>
        </section>
      </main>
    </>
  )
}
