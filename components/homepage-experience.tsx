'use client'

import { useState } from 'react'
import { ArrowRight, Code2, MonitorSmartphone, ShieldCheck, Sparkles } from 'lucide-react'
import styles from './homepage-experience.module.css'

const journeySteps = [
  ['Landing', 'A clear first impression'],
  ['Understand services', 'Explain what the business does'],
  ['Build trust', 'Share useful, accurate details'],
  ['Make an enquiry', 'Offer a straightforward next step'],
] as const

const engineeringFeatures = [
  ['Custom-built website', 'Designed and developed to the agreed scope'],
  ['Next.js App Router', 'A modern application framework'],
  ['Responsive interface', 'Layouts for phones, tablets and desktops'],
  ['Managed hosting', 'Hosting while the plan is active'],
  ['SSL and daily backups', 'Included in the managed service'],
  ['Website Care and support', 'Ongoing help while the plan is active'],
] as const

export function HomepageExperience() {
  const [activeView, setActiveView] = useState<'journey' | 'engineering'>('journey')
  const isJourney = activeView === 'journey'

  return (
    <section className={styles.experience} aria-label="How a considered website experience works">
      <div className={styles.experienceTop}>
        <span className={styles.experienceLabel}><span aria-hidden="true" /> WEBSITE EXPERIENCE</span>
        <div className={styles.viewControls} role="group" aria-label="Choose a website showcase view">
          <button type="button" aria-pressed={isJourney} onClick={() => setActiveView('journey')}>Customer Journey</button>
          <button type="button" aria-pressed={!isJourney} onClick={() => setActiveView('engineering')}>Under the Hood</button>
        </div>
      </div>

      <div className={styles.experiencePanel} aria-live="polite" aria-atomic="true">
        {isJourney ? (
          <>
            <div className={styles.panelHeading}>
              <span className={styles.panelIcon}><Sparkles size={17} aria-hidden="true" /></span>
              <div>
                <h2>Make the next step clear.</h2>
                <p>A useful website helps visitors find their way.</p>
              </div>
            </div>
            <ol className={styles.journeySteps} aria-label="A typical customer website journey">
              {journeySteps.map(([title, description], index) => (
                <li key={title}>
                  <span className={styles.stepNumber}>0{index + 1}</span>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </li>
              ))}
            </ol>
            <p className={styles.journeyNote}>Clear structure supports understanding; it does not guarantee a particular business result.</p>
          </>
        ) : (
          <>
            <div className={styles.panelHeading}>
              <span className={styles.panelIcon}><Code2 size={17} aria-hidden="true" /></span>
              <div>
                <h2>Built to work, and looked after.</h2>
                <p>Design, engineering and ongoing care in one service.</p>
              </div>
            </div>
            <ul className={styles.engineeringFeatures}>
              {engineeringFeatures.map(([title, description], index) => (
                <li key={title}>
                  <span className={styles.featureNumber}>0{index + 1}</span>
                  <span><strong>{title}</strong><small>{description}</small></span>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
      <div className={styles.experienceFooter}><span>BUILT AROUND YOUR BUSINESS</span><span>DESIGN · BUILD · MANAGE</span></div>
    </section>
  )
}

const connectedServices = [
  'Website strategy and design',
  'Custom website development',
  'Managed hosting',
  'Website Care and maintenance',
  'SEO and optimisation',
] as const

export function HomepageBento() {
  return (
    <section className={`section-pad ${styles.systemSection}`} aria-labelledby="connected-system-title">
      <div className="wrap">
        <div className={styles.systemIntro}>
          <div>
            <span className="eyebrow">One connected service</span>
            <h2 id="connected-system-title" className="section-title font-serif">Thoughtfully designed. Custom built. Looked after.</h2>
          </div>
          <p>Strategy, development, hosting and care work together so customers can understand the offer and find the next step. Search optimisation supports discoverability without promising rankings.</p>
        </div>

        <p className={styles.customBuildStatement}>Every SihleB website is custom built by us — not a downloaded theme or a template we reskin.</p>
        <ul className={styles.serviceFlow} aria-label="Connected website services">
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
            <ol className={styles.miniJourney} aria-label="Website structure example">
              {journeySteps.map(([title], index) => <li key={title}><span>0{index + 1}</span><strong>{title}</strong></li>)}
            </ol>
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
