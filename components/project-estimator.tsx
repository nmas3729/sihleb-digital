'use client'

import { useCallback, useRef, useState, type FormEvent } from 'react'
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile'
import { ArrowLeft, ArrowRight, Check, Send } from 'lucide-react'
import { submitContactEnquiry } from '@/app/actions/forms'
import { isGenuineEmailDelivery } from '@/lib/enquiry-success'
import { customBudgetOptions, estimatorDisclaimers, estimatorManagedPlans, onceOffBudgetOptions, onceOffWebsitePackages, type EstimatorPath } from '@/lib/project-estimator'
import { createWhatsAppUrl } from '@/lib/whatsapp'
import { pricingData } from '@/data/pricing'
import styles from './project-estimator.module.css'

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? ''

const pathOptions: Array<{ value: EstimatorPath; title: string; description: string }> = [
  { value: 'managed', title: 'Managed Website Plan', description: 'An ongoing professional presence with hosting, Website Care and support.' },
  { value: 'once-off', title: 'Once-Off Website Project', description: 'A separately purchased website project scoped around your business outcomes and customer actions.' },
  { value: 'custom', title: 'Business Systems & Automation', description: 'Custom applications, integrations and operational workflows for more substantial requirements.' },
  { value: 'unsure', title: 'I’m not sure', description: 'Help me identify the right route based on the problem and requirements.' },
]

const commonProblems = [
  'Customers do not understand what we offer.',
  'Our online presence needs improvement.',
  'We receive enquiries but struggle to manage them.',
  'Quotations and follow-ups take too long.',
  'Too much work is handled manually.',
  'Our business tools are disconnected.',
  'Bookings or availability are difficult to manage.',
  'We need a custom digital system.',
  'We need ongoing digital support.',
  'Other.',
]

const timingOptions = ['Immediately', 'Within 30 days', 'Within 1–3 months', 'Later', 'Still researching']

function makeReference() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return `SE-${crypto.randomUUID().slice(0, 8).toUpperCase()}`
  return `SE-${Date.now().toString(36).toUpperCase()}`
}

export function ProjectEstimator() {
  const [step, setStep] = useState(1)
  const [path, setPath] = useState<EstimatorPath | ''>('')
  const [managedPlan, setManagedPlan] = useState('Essential')
  const [industry, setIndustry] = useState('')
  const [businessName, setBusinessName] = useState('')
  const [location, setLocation] = useState('')
  const [websiteUrl, setWebsiteUrl] = useState('')
  const [trading, setTrading] = useState('Yes')
  const [teamSize, setTeamSize] = useState('')
  const [problem, setProblem] = useState('')
  const [problemDescription, setProblemDescription] = useState('')
  const [outcomeScope, setOutcomeScope] = useState('Core offer & enquiry capture')
  const [needsHosting, setNeedsHosting] = useState(false)
  const [currentProcess, setCurrentProcess] = useState('')
  const [tools, setTools] = useState('')
  const [workflowCount, setWorkflowCount] = useState('1')
  const [needsNewSoftware, setNeedsNewSoftware] = useState('Yes — new software')
  const [successNeed, setSuccessNeed] = useState('')
  const [budget, setBudget] = useState('')
  const [timing, setTiming] = useState('Still researching')
  const [decisionMaker, setDecisionMaker] = useState('Yes')
  const [informationAvailable, setInformationAvailable] = useState('Yes')
  const [discussedInternally, setDiscussedInternally] = useState('Not yet')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [preferredContact, setPreferredContact] = useState('Email')
  const [consent, setConsent] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const turnstileRef = useRef<TurnstileInstance | null>(null)
  const submittingRef = useRef(false)

  const effectivePath: EstimatorPath = path === 'unsure'
    ? (problem === 'Too much work is handled manually.' || problem === 'Our business tools are disconnected.' || problem === 'Bookings or availability are difficult to manage.' || problem === 'We need a custom digital system.'
      ? 'custom'
      : 'once-off')
    : (path as EstimatorPath)

  const totalSteps = 8

  const validateStep = useCallback(() => {
    setError('')
    if (step === 1 && !path) return 'Select the type of project or choose I’m not sure.'
    if (step === 2 && (!businessName.trim() || !industry || !location.trim())) return 'Enter the business name, industry and location.'
    if (step === 3 && !problem) return 'Select the main problem you want to improve.'
    if (step === 4) {
      if (path === 'managed' && !managedPlan) return 'Select a managed plan.'
      if (path === 'custom' && (!currentProcess.trim() || !successNeed.trim())) return 'Describe the current process and the outcome the solution needs to achieve.'
    }
    if (step === 5 && effectivePath !== 'managed' && !budget) return 'Select a budget indication or choose Not sure yet.'
    if (step === 6 && !timing) return 'Select a project timing.'
    if (step === 7) {
      if (!name.trim() || !email.trim() || !consent) return 'Enter your name, email address and consent to be contacted.'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Enter a valid email address.'
    }
    return ''
  }, [step, path, effectivePath, businessName, industry, location, problem, managedPlan, currentProcess, successNeed, budget, timing, name, email, consent])

  function continueStep() {
    const validationError = validateStep()
    if (validationError) {
      setError(validationError)
      return
    }
    setStep((current) => Math.min(totalSteps, current + 1))
  }

  function backStep() {
    setError('')
    setStep((current) => Math.max(1, current - 1))
  }

  function getOnceOffPackage() {
    if (outcomeScope === 'Connected CRM/quoting/invoicing automation') return onceOffWebsitePackages[3]
    if (outcomeScope === 'Structured quote/booking intake') return onceOffWebsitePackages[2]
    if (outcomeScope === 'Dedicated multi-service structure') return onceOffWebsitePackages[1]
    return onceOffWebsitePackages[0]
  }

  const onceOffPackage = getOnceOffPackage()

  const getQualification = () => {
    const ready = timing === 'Immediately' || timing === 'Within 30 days' || timing === 'Within 1–3 months'
    const informed = informationAvailable === 'Yes' && discussedInternally !== 'Not yet'
    if (effectivePath === 'managed') return ready && decisionMaker === 'Yes' ? 'Priority' : 'Potential'
    if (effectivePath === 'once-off') {
      if (budget === pricingData.legacy.onceOffBelowMinimum) return 'Potential'
      if (ready && decisionMaker === 'Yes' && informed) return 'Priority'
      return 'Potential'
    }
    if (budget === pricingData.legacy.customBudgetBands[0]) {
      if (trading === 'Yes' && problem && currentProcess.trim()) return 'Potential'
      return 'Not Currently Qualified'
    }
    if (budget !== 'Not sure yet' && ready && decisionMaker === 'Yes' && informed) return 'Priority'
    return 'Potential'
  }

  const qualification = getQualification()

  function getEstimatePresentation() {
    if (effectivePath === 'managed') {
      const plan = estimatorManagedPlans[managedPlan as keyof typeof estimatorManagedPlans]
      if (!plan || plan.monthly === null) return { title: 'Requirements assessment needed for an accurate estimate.', subtitle: 'Monthly plan and scope', price: 'Requirements assessment needed for an accurate estimate.' }
      return { title: `${plan.label}`, subtitle: 'Monthly subscription', price: `R${plan.monthly}/month`, deposit: plan.deposit }
    }
    if (effectivePath === 'once-off') {
      if (budget === pricingData.legacy.onceOffBelowMinimum) return { title: `Below the ${pricingData.onceOff.packages[0].price} once-off minimum`, subtitle: 'An alternative may be more suitable', price: 'Consider Express or Essential Managed Website Plans, or discuss a smaller defined requirement.' }
      return { title: onceOffPackage.name, subtitle: onceOffPackage.scope, price: onceOffPackage.price }
    }
    if (budget === pricingData.legacy.customBudgetBands[0]) {
      return { title: `Below the ${pricingData.legacy.customSystemsMinimum} custom-systems threshold`, subtitle: 'An alternative may be more suitable', price: 'Discuss a smaller scoped requirement or an alternative SihleB service.' }
    }
    return { title: 'Custom Business Systems & Automation', subtitle: 'Minimum qualification threshold', price: pricingData.legacy.customSystemsMinimumPlus }
  }

  const estimate = getEstimatePresentation()

  const handleTurnstileError = useCallback(() => {
    setTurnstileToken('')
    setError('The security check could not be loaded. Please refresh the page and try again.')
  }, [])

  async function submitEstimate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submittingRef.current) return
    if (!turnstileToken) {
      setError('Complete the security check before sending your enquiry.')
      return
    }

    const reference = makeReference()
    const submittedAt = new Date().toISOString()
    const estimateType = effectivePath === 'managed' ? 'monthly' : effectivePath === 'once-off' ? 'one-off' : 'indicative custom'
    const details = [
      `ESTIMATOR REFERENCE: ${reference}`,
      `Purchasing path: ${effectivePath === 'managed' ? 'Managed Website Plan' : effectivePath === 'once-off' ? 'Once-Off Website Project' : 'Business Systems & Automation'}`,
      `Business: ${businessName}`,
      `Industry: ${industry || 'Not specified'}`,
      `Location: ${location}`,
      `Website: ${websiteUrl || 'Not provided'}`,
      `Team size: ${teamSize || 'Not specified'}`,
      `Trading: ${trading}`,
      `Problem: ${problem}`,
      `Problem description: ${problemDescription || 'Not provided'}`,
      effectivePath === 'once-off' ? `Outcome/workflow scope: ${outcomeScope}; hosting: ${needsHosting ? 'Yes' : 'No'}` : '',
      effectivePath === 'managed' ? `Managed plan selected: ${managedPlan}; hosting: ${needsHosting ? 'Yes' : 'No'}` : '',
      effectivePath === 'custom' ? `Current process: ${currentProcess}; tools: ${tools || 'Not specified'}; workflows: ${workflowCount}; software need: ${needsNewSoftware}; success need: ${successNeed}` : '',
      `Budget band: ${budget || 'Not sure yet'}`,
      `Timing: ${timing}`,
      `Decision-maker: ${decisionMaker}`,
      `Information available: ${informationAvailable}`,
      `Discussed internally: ${discussedInternally}`,
      `Preferred contact: ${preferredContact}`,
      `Estimate presented: ${estimate.price}`,
      `Estimate type: ${estimateType}`,
      `Internal qualification: ${qualification}`,
      `Recommended next action: ${qualification === 'Priority' ? 'Prepare for a detailed requirements discussion.' : qualification === 'Potential' ? 'Request clarification and arrange an appropriate discussion.' : 'Explain alternatives and determine whether a smaller requirement is suitable.'}`,
      `Submitted: ${submittedAt}`,
    ].filter(Boolean).join('\n')
    if (details.length > 2000) {
      setError('Your combined project details exceed the 2,000-character limit. Go back and shorten your descriptions before sending.')
      return
    }

    const formData = new FormData()
    formData.set('name', name)
    formData.set('business', businessName)
    formData.set('email', email)
    formData.set('phone', phone)
    formData.set('service', effectivePath === 'custom'
      ? 'Custom software or web application'
      : effectivePath === 'managed'
        ? managedPlan === 'Express'
          ? 'SihleB Express'
          : managedPlan === 'Essential'
            ? 'Website design or redesign'
            : 'Not sure yet'
        : 'Website design or redesign')
    formData.set('package', effectivePath === 'once-off'
      ? onceOffPackage.name
      : effectivePath === 'managed' && managedPlan !== 'Express'
        ? managedPlan
        : '')
    formData.set('budget', budget || 'Not sure yet')
    formData.set('details', details)
    formData.set('consent', consent ? 'on' : '')
    formData.set('cf-turnstile-response', turnstileToken)

    submittingRef.current = true
    setSubmitting(true)
    setError('')
    try {
      const result = await submitContactEnquiry(formData)
      if (isGenuineEmailDelivery(result.status === 'sent', result.status)) {
        setSubmitted(true)
      } else if (result.status === 'mocked') {
        setError('Test mode submission received. Email delivery was mocked and no email was sent.')
      } else {
        setError(result.status === 'error' ? result.message : 'Your enquiry could not be sent. Please try again later.')
      }
    } catch {
      setError('Your enquiry could not be sent because of a connection problem. Please try again.')
    } finally {
      submittingRef.current = false
      setSubmitting(false)
      setTurnstileToken('')
      turnstileRef.current?.reset()
    }
  }

  const progress = (step / totalSteps) * 100
  const chosenRouteLabel = effectivePath === 'managed' ? 'Managed Website Plan' : effectivePath === 'once-off' ? 'Once-Off Website Project' : effectivePath === 'custom' ? 'Business Systems & Automation' : 'Not sure yet'
  const outcomeScopeLabel = effectivePath === 'managed'
    ? `${managedPlan} managed plan`
    : effectivePath === 'once-off'
      ? outcomeScope
      : effectivePath === 'custom'
        ? successNeed || currentProcess || 'Custom workflow scope'
        : problem || 'Requirements assessment'
  const whatsappMessage = `Hi SihleB, my estimator route is ${chosenRouteLabel}. My outcome/workflow scope is ${outcomeScopeLabel}. The indicative range is ${estimate.price}.`

  if (submitted) {
    return (
      <section className={`section-pad ${styles.estimatorSection}`}><div className="wrap"><div className={styles.resultCard} role="status"><span className={styles.resultIcon}><Check size={22} aria-hidden="true" /></span><span className="eyebrow">Enquiry received</span><h2>Your estimator enquiry has been sent.</h2><p>SihleB will review the information and contact you through your preferred method. This does not commit you to purchasing a project.</p></div></div></section>
    )
  }

  return (
    <section className={`section-pad ${styles.estimatorSection}`}><div className="wrap estimator-layout">
      <aside className={styles.progressRail} aria-label="Estimator progress">
        <span className="eyebrow">Indicative investment</span>
        <strong>{step <= 7 ? `Step ${step} of 7` : 'Your estimate'}</strong>
        <p>This tool provides an initial indication, not a final quotation.</p>
        <progress value={progress} max="100" aria-label="Estimator progress" />
      </aside>

      <div className={styles.estimatorCard}>
        {step === 1 && (
          <div className={styles.stepPanel}>
            <span className="eyebrow">Step 1</span>
            <h2>What do you need?</h2>
            <div className={styles.optionGrid} role="radiogroup" aria-label="Purchasing path">
              {pathOptions.map((option) => (
                <label className={`${styles.optionCard}${path === option.value ? ` ${styles.optionSelected}` : ''}`} key={option.value}>
                  <input type="radio" name="path" value={option.value} checked={path === option.value} onChange={() => setPath(option.value)} />
                  <strong>{option.title}</strong>
                  <span>{option.description}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className={styles.stepPanel}>
            <span className="eyebrow">Step 2</span><h2>Tell us about the business</h2>
            <div className="form-fields">
              <label className="field">Business name<input value={businessName} onChange={(event) => setBusinessName(event.target.value)} required /></label>
              <label className="field">Industry<select value={industry} onChange={(event) => setIndustry(event.target.value)} required><option value="" disabled>Select an industry</option><option>Trades &amp; Technical Services</option><option>Health &amp; Wellness</option><option>Travel &amp; Tourism</option><option>Professional Services</option><option>Local &amp; Business Services</option><option>Hospitality</option><option>Light Manufacturing &amp; Industrial</option></select></label>
              <label className="field">Business location<input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="City or province" required /></label>
              <label className="field">Current website URL (optional)<input value={websiteUrl} onChange={(event) => setWebsiteUrl(event.target.value)} placeholder="https://" /></label>
              <label className="field">Is the business already trading?<select value={trading} onChange={(event) => setTrading(event.target.value)}><option>Yes</option><option>Not yet</option></select></label>
              <label className="field">Approximate team size<select value={teamSize} onChange={(event) => setTeamSize(event.target.value)}><option value="">Select a range</option><option>1–5 people</option><option>6–20 people</option><option>21–50 people</option><option>More than 50 people</option></select></label>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className={styles.stepPanel}>
            <span className="eyebrow">Step 3</span><h2>What are you trying to improve?</h2>
            <div className={styles.problemGrid} role="radiogroup" aria-label="Business problem">
              {commonProblems.map((item) => <label className={`${styles.problemOption}${problem === item ? ` ${styles.optionSelected}` : ''}`} key={item}><input type="radio" name="problem" value={item} checked={problem === item} onChange={() => setProblem(item)} /><span>{item}</span></label>)}
            </div>
            <label className="field">Short description<textarea value={problemDescription} onChange={(event) => setProblemDescription(event.target.value)} rows={4} placeholder="Briefly describe what is happening in the business." /></label>
          </div>
        )}

        {step === 4 && (
          <div className={styles.stepPanel}>
            <span className="eyebrow">Step 4</span><h2>Requirements</h2>
            {effectivePath === 'managed' && <div className={styles.compactChoices}>{(['Express', 'Essential', 'Launch', 'Growth', 'Signature'] as const).map((plan) => <label className={`${styles.optionCard}${managedPlan === plan ? ` ${styles.optionSelected}` : ''}`} key={plan}><input type="radio" name="managed-plan" checked={managedPlan === plan} onChange={() => setManagedPlan(plan)} /><strong>{estimatorManagedPlans[plan].label}</strong></label>)}</div>}
            {effectivePath === 'once-off' && <div className={styles.requirementGrid}><div className="field full-field"><strong>Which outcome or workflow scope fits best?</strong>{['Core offer & enquiry capture', 'Dedicated multi-service structure', 'Structured quote/booking intake', 'Connected CRM/quoting/invoicing automation'].map((option) => <label className={styles.checkOption} key={option}><input type="radio" name="outcome-scope" checked={outcomeScope === option} onChange={() => setOutcomeScope(option)} />{option}</label>)}</div><label className={styles.checkOption}><input type="checkbox" checked={needsHosting} onChange={(event) => setNeedsHosting(event.target.checked)} />Ongoing managed hosting and support</label></div>}
            {effectivePath === 'custom' && <div className={styles.requirementGrid}><label className="field full-field">How is the process handled today?<textarea value={currentProcess} onChange={(event) => setCurrentProcess(event.target.value)} rows={4} placeholder="Describe the manual process or existing workflow." /></label><label className="field">Which tools or systems are involved?<input value={tools} onChange={(event) => setTools(event.target.value)} placeholder="Email, spreadsheets, accounting, CRM, etc." /></label><label className="field">How many workflows need improvement?<select value={workflowCount} onChange={(event) => setWorkflowCount(event.target.value)}><option>1</option><option>2–3</option><option>4–6</option><option>More than 6</option></select></label><label className="field">Do you need new software or existing-system integration?<select value={needsNewSoftware} onChange={(event) => setNeedsNewSoftware(event.target.value)}><option>Yes — new software</option><option>Yes — integrate existing systems</option><option>Both</option><option>Not sure yet</option></select></label><label className="field full-field">What does a successful solution need to accomplish?<textarea value={successNeed} onChange={(event) => setSuccessNeed(event.target.value)} rows={4} /></label></div>}
          </div>
        )}

        {step === 5 && (
          <div className={styles.stepPanel}>
            <span className="eyebrow">Step 5</span><h2>Investment indication</h2>
            {effectivePath === 'managed' ? <div className={styles.managedBudget}><p>Selecting <strong>{managedPlan}</strong> uses the published managed-plan amount where applicable.</p>{estimatorManagedPlans[managedPlan as keyof typeof estimatorManagedPlans].monthly === null ? <p>Requirements assessment needed for an accurate estimate.</p> : <><div className={styles.priceBreakdown}><div><span>Monthly subscription</span><strong>R{estimatorManagedPlans[managedPlan as keyof typeof estimatorManagedPlans].monthly}/month</strong></div><div><span>Refundable commitment deposit</span><strong>R{estimatorManagedPlans[managedPlan as keyof typeof estimatorManagedPlans].deposit}</strong></div></div><p className={styles.disclaimerText}>{estimatorDisclaimers.managed}</p></>}</div> : <><div className={styles.budgetGrid}>{(effectivePath === 'custom' ? customBudgetOptions : onceOffBudgetOptions).map((option) => <label className={`${styles.budgetOption}${budget === option ? ` ${styles.optionSelected}` : ''}`} key={option}><input type="radio" name="budget" checked={budget === option} onChange={() => setBudget(option)} /><span>{option}</span></label>)}</div>{effectivePath === 'once-off' && <p className={styles.disclaimerText}>{estimatorDisclaimers.onceOff}</p>}</>}
          </div>
        )}

        {step === 6 && (
          <div className={styles.stepPanel}>
            <span className="eyebrow">Step 6</span><h2>Timing and readiness</h2>
            <div className={styles.timingGrid}>{timingOptions.map((option) => <label className={`${styles.budgetOption}${timing === option ? ` ${styles.optionSelected}` : ''}`} key={option}><input type="radio" name="timing" checked={timing === option} onChange={() => setTiming(option)} /><span>{option}</span></label>)}</div>
            <div className="form-fields">
              <label className="field">Are you the business owner or decision-maker?<select value={decisionMaker} onChange={(event) => setDecisionMaker(event.target.value)}><option>Yes</option><option>Involved but not the final decision-maker</option><option>No</option></select></label>
              <label className="field">Is the required content or information available?<select value={informationAvailable} onChange={(event) => setInformationAvailable(event.target.value)}><option>Yes</option><option>Partially</option><option>Not yet</option></select></label>
              <label className="field full-field">Has the investment been discussed internally?<select value={discussedInternally} onChange={(event) => setDiscussedInternally(event.target.value)}><option>Not yet</option><option>We are discussing it</option><option>Approved in principle</option></select></label>
            </div>
          </div>
        )}

        {step === 7 && (
          <div className={styles.stepPanel}>
            <span className="eyebrow">Step 7</span><h2>Contact information</h2>
            <div className="form-fields">
              <label className="field">Full name<input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" required /></label>
              <label className="field">Business email<input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" required /></label>
              <label className="field">Telephone or WhatsApp number<input value={phone} onChange={(event) => setPhone(event.target.value)} type="tel" autoComplete="tel" /></label>
              <label className="field">Preferred contact method<select value={preferredContact} onChange={(event) => setPreferredContact(event.target.value)}><option>Email</option><option>Telephone</option><option>WhatsApp</option></select></label>
              <label className="consent-field full-field"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} required /><span>I agree to send these estimator details to SihleB by email and permit SihleB to contact me regarding this enquiry.</span></label>
            </div>
          </div>
        )}

        {step === 8 && (
          <form className={styles.stepPanel} onSubmit={submitEstimate}>
            <span className="eyebrow">Your Initial Project Estimate</span>
            <h2>{estimate.title}</h2>
            <p>Based on the information you have provided, this is an initial indication of the investment for your selected requirements.</p>
            <div className={styles.resultBreakdown}><div><span>{estimate.subtitle}</span><strong>{estimate.price}</strong></div>{estimate.deposit && <div><span>Refundable commitment deposit</span><strong>R{estimate.deposit}</strong></div>}</div>
            {effectivePath === 'managed' && <p className={styles.noLockIn}><strong>No contracts. No commitments.</strong><span>{"Cancel anytime — you stay because you love your site, not because you're locked in."}</span></p>}
            {effectivePath === 'custom' && budget !== pricingData.legacy.customBudgetBands[0] && <p className={styles.disclaimerText}>{estimatorDisclaimers.custom}</p>}
            {effectivePath === 'once-off' && <p className={styles.disclaimerText}>{estimatorDisclaimers.onceOff}</p>}
            <p className={styles.disclaimerText}>{estimatorDisclaimers.general}</p>
            {effectivePath === 'managed' && <p className={styles.disclaimerText}>{estimatorDisclaimers.managed}</p>}
            {turnstileSiteKey ? <Turnstile ref={turnstileRef} siteKey={turnstileSiteKey} aria-label="Spam protection security check" options={{ action: 'contact' }} onSuccess={setTurnstileToken} onExpire={() => setTurnstileToken('')} onError={handleTurnstileError} /> : <p className="form-note">The security check is not configured. Submission will be unavailable until it is configured.</p>}
            {error && <p className="field-error" role="alert">{error}</p>}
            <button className="btn" type="submit" disabled={submitting || !turnstileSiteKey}><Send size={15} aria-hidden="true" />{submitting ? 'Sending…' : 'Request My Detailed Quotation'}</button>
            <a className="line-link" href={createWhatsAppUrl(whatsappMessage)} target="_blank" rel="noopener noreferrer">Continue on WhatsApp with this estimate</a>
            <p className="form-note">Submitting an estimate request does not commit you to purchasing or require payment.</p>
          </form>
        )}

        {error && step !== 8 && <p className="field-error" role="alert">{error}</p>}

        {step < 8 && <div className={styles.controls}><button type="button" className="line-link" onClick={backStep} disabled={step === 1}><ArrowLeft size={15} aria-hidden="true" /> Back</button><button type="button" className="btn" onClick={continueStep}>Continue <ArrowRight size={15} aria-hidden="true" /></button></div>}
        {step === 8 && <div className={styles.controls}><button type="button" className="line-link" onClick={backStep}><ArrowLeft size={15} aria-hidden="true" /> Back to contact details</button></div>}
      </div>
    </div></section>
  )
}
