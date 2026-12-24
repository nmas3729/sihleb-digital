import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { HomepageBento, HomepageExperience } from '@/components/homepage-experience'
import { ProjectShowcase } from '@/components/project-showcase'
import TrustindexWidget from '@/components/trustindex-widget'
import { JsonLd } from '@/components/json-ld'
import { homepageProjects } from '@/lib/site-content'
import styles from '@/components/homepage-experience.module.css'
import { createPageMetadata, SITE_URL } from '@/lib/seo'

const challenges = [
  ['01', 'Customers find it difficult to understand the business offering.'],
  ['02', 'Enquiries arrive through different channels but are not managed centrally.'],
  ['03', 'Quotations and customer follow-ups take too long.'],
  ['04', 'Bookings, availability and scheduling rely on manual coordination.'],
  ['05', 'Staff copy information between disconnected tools and spreadsheets.'],
  ['06', 'Jobs and customer activity are difficult to see or track.'],
  ['07', 'The business depends too heavily on the owner for everyday coordination.'],
  ['08', 'Nobody dependable maintains or supports the digital systems.'],
] as const

const studioResponses = [
  ['01', 'A clear customer-facing presence that explains the offer and builds trust.'],
  ['02', 'Systems for capturing, managing and following up enquiries.'],
  ['03', 'Automation and integrations that reduce repetitive manual work.'],
  ['04', 'Booking, scheduling, managed hosting and ongoing support around the agreed solution.'],
] as const

const processSteps = [
  ['01', 'Understand and agree', 'Define the business challenge, desired outcome and appropriate solution.'],
  ['02', 'Design and implement', 'Plan and build the agreed presence, workflow or integrated digital system.'],
  ['03', 'Launch and support', 'Complete implementation and provide the agreed management or ongoing support.'],
] as const

export const metadata = createPageMetadata({
  title: 'Digital Solutions for Established South African Businesses',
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
      <main>
        <section className={`dark-section hero-section ${styles.heroAtmosphere}`}>
          <div className="wrap hero-layout">
            <div className={styles.heroCopy}>
              <span className="eyebrow brand-accent">Custom digital solutions. Practical business support.</span>
              <h1 className="display text-balance font-serif">Your Website Should Make You Money—Not Just Look Pretty.</h1>
              <p className="hero-copy">Your business needs more than an attractive online presence. Customers need to trust you, understand what you offer and know what to do next. SihleB combines strategy, custom development, business process automation and ongoing digital support to help established businesses solve practical digital challenges.</p>
              <div className={styles.heroActions}>
                <div className={styles.heroCtaGroup}>
                  <div className={styles.heroCtaOption}>
                    <Link href="/express" className="btn">Explore Managed Website Plans <ArrowUpRight size={16} aria-hidden="true" /></Link>
                    <p className={styles.heroCtaDescription}>For a managed website with hosting and ongoing care.</p>
                  </div>
                  <div className={styles.heroCtaOption}>
                    <Link href="/project-estimator" className={`btn btn-outline ${styles.heroEstimateCta}`}>Get an Instant Estimate <ArrowUpRight size={16} aria-hidden="true" /></Link>
                    <p className={styles.heroCtaDescription}>Explore website, custom system and automation costs.</p>
                  </div>
                </div>
                <p className={styles.heroRecommendation}><strong>Essential — R950/month</strong><span>· Recommended starting point</span></p>
                <div className={styles.googleTrust} role="img" aria-label="Five stars rating on Google">
                  <Image src="/images/google-reviews-mark.png" alt="Five stars rating on Google" width={363} height={72} sizes="220px" />
                </div>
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
              <span className="eyebrow">Practical business challenges</span>
              <h2 id="challenge-title" className="section-title font-serif">When your digital tools make work harder instead of easier.</h2>
            </header>
            <div className={styles.challengeGrid}>
              <article className={styles.challengeCard}>
                <span className="eyebrow">What businesses run into</span>
                <h3>Your business should not have to work around its digital presence.</h3>
                <ol>{challenges.map(([number, text]) => <li key={number}><span>{number}</span><strong>{text}</strong></li>)}</ol>
              </article>
              <article className={`${styles.challengeCard} ${styles.challengeResponse}`}>
                <span className="eyebrow brand-accent">The SihleB approach</span>
                <h3>The right solution, implemented and supported.</h3>
                <ol>{studioResponses.map(([number, text]) => <li key={number}><span>{number}</span><strong>{text}</strong></li>)}</ol>
              </article>
            </div>
          </div>
        </section>

        <HomepageBento />

        <section className={`section-pad ${styles.industrySection}`} aria-labelledby="industry-title">
          <div className="wrap">
            <div className={styles.industryIntro}>
              <div><span className="eyebrow">Who we work with</span><h2 id="industry-title" className="section-title font-serif">Digital support for established South African businesses.</h2></div>
              <div>
                <p className={styles.industryCopy}>SihleB works with owner-run businesses that need a professional, dependable presence and practical help as their customer communication and operations evolve.</p>
                <ul className={styles.industryTags}>
                  <li>Trades &amp; Technical Services</li>
                  <li>Health &amp; Wellness</li>
                  <li>Travel &amp; Tourism</li>
                  <li>Professional Services</li>
                  <li>Local &amp; Business Services</li>
                  <li>Hospitality</li>
                  <li>Manufacturing &amp; Industrial</li>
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
                Real feedback from businesses that have experienced working with SihleB Digital Studio.
              </p>
            </div>
            <TrustindexWidget />
          </div>
        </section>

        <section className="section-pad section-muted" aria-labelledby="managed-plans-title">
          <div className="wrap">
            <div className="section-heading">
              <div><span className="eyebrow">Managed website plans</span><h2 id="managed-plans-title" className="section-title font-serif">A professional website, looked after over time.</h2></div>
            </div>
            <div className={styles.managedPlanReassurance}>
              <strong>No contracts. No commitments.</strong>
              <p>{"Cancel anytime — you stay because you love your site, not because you're locked in."}</p>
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
            <p className={styles.onceOffLink}><Link href="/project-estimator" className="line-link">Get an Instant Estimate <ArrowUpRight size={13} aria-hidden="true" /></Link></p>
            <p className={styles.onceOffLink}><Link href="/pricing" className="line-link">Prefer a conventional once-off project? See website packages.</Link></p>
          </div>
        </section>

        <section className={`section-pad ${styles.processSection}`} aria-labelledby="process-title">
          <div className="wrap">
            <div className={styles.processIntro}>
              <div><span className="eyebrow brand-accent">A clear process</span><h2 id="process-title" className="section-title font-serif">From a business challenge to an agreed, supported solution.</h2></div>
              <p>Requirements, scope and responsibilities are confirmed before implementation begins.</p>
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
              <p>Explore managed plans for a professional digital presence, hosting and ongoing care—or discuss a separately scoped solution for more substantial business requirements.</p>
            </div>
            <Link href="/express" className="btn">Explore Managed Website Plans <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className={`wrap ${styles.finalLinks}`}><Link href="/pricing" className="line-link">Prefer a conventional project? See our once-off packages.</Link></div>
        </section>
      </main>
    </>
  )
}
