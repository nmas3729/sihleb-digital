'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import Link from 'next/link'
import { ArrowRight, Code2, MonitorSmartphone, ShieldCheck, Sparkles } from 'lucide-react'
import styles from './homepage-experience.module.css'

const journeySteps = [
  {
    title: 'Discover your business',
    description: 'Customers find your business through search, referrals and other discovery channels.',
    helps: 'Professional presentation · Search-friendly structure · SEO foundations',
  },
  {
    title: 'Understand what you offer',
    description: 'Customers clearly understand your services, products, capabilities and value.',
    helps: 'Information architecture · Customer-focused content · Custom UI/UX',
  },
  {
    title: 'Take the next step',
    description: 'Customers can enquire, request a quote, book, check availability or purchase.',
    helps: 'Enquiries · Booking engines · Availability · Reservations · E-commerce',
  },
  {
    title: 'The business responds',
    description: 'Requests move into a clear process for your team to receive and manage.',
    helps: 'Structured handling · Notifications · Integrations · Process automation',
  },
] as const

const engineeringFeatures = [
  {
    title: 'Strategy and experience',
    description: 'Understand the business, customers and problem that needs solving.',
    capabilities: 'Strategy · Journey mapping · Information architecture · UI/UX design',
  },
  {
    title: 'Custom development',
    description: 'Build digital solutions around the actual requirements.',
    capabilities: 'Website development · Tailored applications · E-commerce · Booking · Reservations',
  },
  {
    title: 'Automation and integrations',
    description: 'Improve how business processes and systems work together.',
    capabilities: 'Automation · Manual-process replacement · Workflows · APIs · System connections',
  },
  {
    title: 'Ongoing management',
    description: 'Continue supporting the solution after implementation.',
    capabilities: 'Managed hosting · Website Care · SSL · Backups · Maintenance · Support',
  },
] as const

export function HomepageExperience() {
  const [activeView, setActiveView] = useState<'journey' | 'engineering'>('journey')
  const journeyTabRef = useRef<HTMLButtonElement>(null)
  const engineeringTabRef = useRef<HTMLButtonElement>(null)
  const isJourney = activeView === 'journey'

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, selectedView: 'journey' | 'engineering') {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()

    const nextView = event.key === 'Home'
      ? 'journey'
      : event.key === 'End'
        ? 'engineering'
        : selectedView === 'journey'
          ? 'engineering'
          : 'journey'

    setActiveView(nextView)
    requestAnimationFrame(() => (nextView === 'journey' ? journeyTabRef : engineeringTabRef).current?.focus())
  }

  return (
    <section className={styles.experience} aria-label="How an agreed digital solution works">
      <div className={styles.experienceTop}>
        <span className={styles.experienceLabel}><span aria-hidden="true" /> DIGITAL SOLUTION</span>
        <div className={styles.viewControls} role="tablist" aria-label="Digital solution demonstration">
          <button ref={journeyTabRef} id="customer-journey-tab" type="button" role="tab" aria-selected={isJourney} aria-controls="customer-journey-panel" tabIndex={isJourney ? 0 : -1} onClick={() => setActiveView('journey')} onKeyDown={(event) => handleTabKeyDown(event, 'journey')}>Customer Journey</button>
          <button ref={engineeringTabRef} id="under-the-hood-tab" type="button" role="tab" aria-selected={!isJourney} aria-controls="under-the-hood-panel" tabIndex={isJourney ? -1 : 0} onClick={() => setActiveView('engineering')} onKeyDown={(event) => handleTabKeyDown(event, 'engineering')}>Under the Hood</button>
        </div>
      </div>

      <div className={styles.experiencePanel} aria-live="polite" aria-atomic="true">
        {isJourney ? (
          <div id="customer-journey-panel" role="tabpanel" aria-labelledby="customer-journey-tab">
            <div className={styles.panelHeading}>
              <span className={styles.panelIcon}><Sparkles size={17} aria-hidden="true" /></span>
              <div>
                <h2>Make the next step easier.</h2>
                <p>Give customers a clearer path from discovering your business to taking action.</p>
              </div>
            </div>
            <ol className={styles.journeySteps} aria-label="Customer journey and supporting solutions">
              {journeySteps.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.stepNumber}>0{index + 1}</span>
                  <span className={styles.stepContent}>
                    <strong>{step.title}</strong>
                    <span>{step.description}</span>
                    <small>SihleB helps with: {step.helps}</small>
                  </span>
                </li>
              ))}
            </ol>
            <p className={styles.journeyNote}>The right customer journey depends on the way your business operates and what your customers need.</p>
          </div>
        ) : (
          <div id="under-the-hood-panel" role="tabpanel" aria-labelledby="under-the-hood-tab">
            <div className={styles.panelHeading}>
              <span className={styles.panelIcon}><Code2 size={17} aria-hidden="true" /></span>
              <div>
                <h2>The technology behind the solution.</h2>
                <p>Every solution is shaped around the business requirements, customer experience and ongoing support needed.</p>
              </div>
            </div>
            <ol className={styles.engineeringFeatures}>
              {engineeringFeatures.map((feature, index) => (
                <li key={feature.title}>
                  <span className={styles.featureNumber}>0{index + 1}</span>
                  <span className={styles.stepContent}>
                    <strong>{feature.title}</strong>
                    <span>{feature.description}</span>
                    <small>{feature.capabilities}</small>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
      <div className={styles.experienceFooter}><span>BUILT AROUND YOUR BUSINESS</span><span>{isJourney ? 'DISCOVER · UNDERSTAND · ACT' : 'Built around your business. Scoped to what you need.'}</span></div>
    </section>
  )
}

const businessOutcomes = [
  'More control',
  'More clarity',
  'Faster follow-ups',
  'Less operational chaos',
  'Better business visibility',
] as const

const connectedServices = [
  'Business presence and trust',
  'Business Systems & Automation',
  'Bookings and customer interactions',
  'Custom development and integrations',
  'Management and ongoing support',
] as const

export function HomepageBento() {
  return (
    <section className={`section-pad ${styles.systemSection}`} aria-labelledby="connected-system-title">
      <div className="wrap">
        <div className={styles.systemIntro}>
          <div>
            <span className="eyebrow">One connected service</span>
            <h2 id="connected-system-title" className="section-title font-serif">The right capability, connected around the business.</h2>
          </div>
          <p>SihleB can improve the digital presence, connect operational processes and continue supporting the result. A new website is not automatically the answer: each solution starts with how the business and its customers operate.</p>
        </div>

        <p className={styles.customBuildStatement}>Every SihleB website is custom built by us — and custom applications, integrations and advanced workflows are scoped separately.</p>
        <ul className={styles.outcomeGrid} aria-label="Possible business outcomes">
          {businessOutcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
        </ul>
        <ul className={styles.serviceFlow} aria-label="Connected digital solution areas">
          {connectedServices.map((service, index) => (
            <li key={service}>
              <span>0{index + 1}</span>
              <strong>{service}</strong>
              {index < connectedServices.length - 1 && <ArrowRight size={14} aria-hidden="true" />}
            </li>
          ))}
        </ul>

        <div className={styles.bentoGrid}>
          <article className={`${styles.bentoCard} ${styles.architectureCard}`}>
            <div className={styles.bentoTitle}><span className={styles.bentoIcon}><Code2 size={17} aria-hidden="true" /></span><span>01 / ARCHITECTURE</span></div>
            <h3>Custom website architecture</h3>
            <p>Arrange services and information around the questions real customers need answered.</p>
          </article>

          <article className={`${styles.bentoCard} ${styles.reliabilityCard}`}>
            <div className={styles.bentoTitle}><span className={styles.bentoIcon}><ShieldCheck size={17} aria-hidden="true" /></span><span>02 / RELIABILITY</span></div>
            <h3>Performance-conscious and dependable</h3>
            <p>Responsive engineering, managed hosting, SSL and daily backups—without invented scores or uptime claims.</p>
            <div className={styles.reliabilityVisual} aria-hidden="true">
              <div className={styles.reliabilityLine}><span /><i /><span /></div>
              <div className={styles.reliabilityLine}><span /><i /><span /></div>
              <div className={styles.reliabilityLine}><span /><i /><span /></div>
              <div className={styles.reliabilitySeal}><ShieldCheck size={27} /></div>
            </div>
          </article>

          <article className={`${styles.bentoCard} ${styles.messagingCard}`}>
            <div className={styles.bentoTitle}><span className={styles.bentoIcon}><Sparkles size={17} aria-hidden="true" /></span><span>03 / MESSAGING + SEO</span></div>
            <h3>Clear messaging. Useful structure.</h3>
            <p>Descriptive headings and well-organised service information help people understand the business.</p>
            <div className={styles.messageExample}>
              <span>WHAT YOU OFFER</span>
              <strong>Services, explained<br />in plain language.</strong>
              <small>Useful details · Clear next steps</small>
            </div>
          </article>

          <article className={`${styles.bentoCard} ${styles.devicesCard}`}>
            <div className={styles.bentoTitle}><span className={styles.bentoIcon}><MonitorSmartphone size={17} aria-hidden="true" /></span><span>04 / RESPONSIVE DESIGN</span></div>
            <h3>Designed for every screen</h3>
            <p>A considered experience across desktop and mobile, with the same clear information hierarchy.</p>
            <div className={styles.deviceShowcase} aria-hidden="true">
              <div className={styles.desktopFrame}>
                <span className={styles.frameTop}><i /><i /><i /></span>
                <span className={styles.desktopContent}>
                  <i /><i /><i /><i /><i /><i />
                </span>
              </div>
              <div className={styles.mobileFrame}>
                <i /><i /><i /><i /><i />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export function ClosingActionStrip() {
  return (
    <section className={styles.closingActionStrip} aria-label="Next steps">
      <div className={`wrap ${styles.closingActionInner}`}>
        <p>Ready to sort out your website or enquiry workflow?</p>
        <div className={styles.closingActionButtons}>
          <Link href="/#managed-plans" className="btn">Explore Managed Plans</Link>
          <a
            href="https://wa.me/27714664935"
            className="btn btn-outline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
