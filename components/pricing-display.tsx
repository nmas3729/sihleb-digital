import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { pricingData, VAT_DISCLOSURE } from '@/data/pricing'

export function ManagedPricingCards({
  enquiryHref = '/express#express-enquiry',
}: {
  enquiryHref?: string
} = {}) {
  return (
    <>
      <div className="managed-plan-cards">
        {pricingData.managed.plans.map((plan) => (
          <article
            className={`pricing-card managed-plan-card${plan.name === 'Essential' ? ' managed-plan-featured' : ''}`}
            id={plan.name === 'Essential' ? 'essential' : undefined}
            key={plan.name}
          >
            {plan.name === 'Essential' && <span className="eyebrow">Recommended</span>}
            <span className="eyebrow">{plan.name}</span>
            <p className="pricing-price">
              {plan.amountLabel}<span className="price-unit">/month</span>
            </p>
            <p className="service-copy">{plan.summary}</p>
            <p className="fine-print">{plan.scope}. {plan.turnaround}.</p>
            <Link href={enquiryHref} className="line-link">
              Enquire about {plan.name} <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
      <ul className="included-list">
        {pricingData.managed.inclusions.map((inclusion) => (
          <li key={inclusion}>
            <Check size={16} aria-hidden="true" />
            {inclusion}
          </li>
        ))}
      </ul>
      <p className="fine-print">
        {pricingData.managed.additionalPlans.join(', ')} monthly plans are available on scope.
      </p>
      <p className="fine-print">{VAT_DISCLOSURE}</p>
    </>
  )
}

export function OnceOffPricingCards() {
  return (
    <div className="pricing-grid">
      {pricingData.onceOff.packages.map((plan) => (
        <article className="pricing-card" key={plan.name}>
          <div className="pricing-heading">
            <div>
              <span className="eyebrow">{plan.name} Once-off</span>
              <span className="eyebrow">Once-off package</span>
            </div>
            <p className="pricing-price">{plan.price}</p>
          </div>
          <p className="service-copy">{plan.summary}</p>
          <ul>
            {plan.features.map((feature) => (
              <li key={feature}>
                <Check size={16} aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <Link
            href={`/contact?service=${encodeURIComponent('Website design or redesign')}&package=${encodeURIComponent(plan.name)}`}
            className="line-link"
          >
            Discuss {plan.name} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  )
}

export function OnceOffPricingTerms() {
  return (
    <div className="regional-pricing-terms">
      <p className="fine-print">{pricingData.disclosures.onceOffYearOne}</p>
      <p className="fine-print">
        After year one, hosting renews at {pricingData.onceOff.hostingRenewal} and
        business email at {pricingData.onceOff.mailboxRenewal}. {pricingData.onceOff.domainRenewal}
      </p>
      <p className="fine-print">{pricingData.onceOff.paymentSchedule}</p>
      <p className="fine-print">{pricingData.onceOff.kickoffScope}</p>
      <p className="fine-print">{VAT_DISCLOSURE}</p>
    </div>
  )
}

export function IndustryPricingSummary() {
  return (
    <section className="section-pad section-muted">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Pricing and scope</span>
            <h2 className="section-title">Choose a suitable starting point.</h2>
          </div>
          <Link className="line-link" href="/pricing">
            Compare all options <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="insight-grid">
          {pricingData.managed.plans.map((plan) => (
            <article className="insight-card" key={plan.name}>
              <span className="eyebrow">Managed / {plan.name}</span>
              <h3>{plan.priceLabel}</h3>
              <p>{plan.scope}. {plan.turnaround}.</p>
            </article>
          ))}
          {pricingData.onceOff.packages.map((plan) => (
            <article className="insight-card" key={plan.name}>
              <span className="eyebrow">Once-off / {plan.name}</span>
              <h3>{plan.price}</h3>
              <p>{plan.summary}</p>
            </article>
          ))}
        </div>
        <p className="fine-print">{VAT_DISCLOSURE}</p>
      </div>
    </section>
  )
}
