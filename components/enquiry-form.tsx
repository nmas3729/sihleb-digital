'use client'

import { useCallback, useRef, useState, type FocusEvent, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { getPackageName, getServiceCategory, trackAnalyticsEvent, trackWhatsAppClick } from '@/lib/analytics'
import { TurnstileWidget } from '@/components/turnstile-widget'
import { createWhatsAppUrl } from '@/lib/whatsapp'

const services = [
  'Website design or redesign',
  'Web development',
  'E-commerce website',
  'Hosting, maintenance and business email',
  'SEO and website optimisation',
  'Custom software or web application',
  'SihleB Express',
  'Not sure yet',
] as const
const packages = ['Essential', 'Launch', 'Growth', 'Signature'] as const

type EnquiryFormProps = { initialService?: string; initialPackage?: string }

export function EnquiryForm({ initialService, initialPackage }: EnquiryFormProps) {
  const [status, setStatus] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileResetVersion, setTurnstileResetVersion] = useState(0)
  const hasTrackedStart = useRef(false)
  const submittingRef = useRef(false)
  const selectedService = services.find((service) => service === initialService) ?? ''
  const selectedPackage = packages.find((packageName) => packageName === initialPackage) ?? ''

  function handleFormFocus(event: FocusEvent<HTMLFormElement>) {
    if (hasTrackedStart.current || !(event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement || event.target instanceof HTMLTextAreaElement)) return
    hasTrackedStart.current = true
    const values = new FormData(event.currentTarget)
    trackAnalyticsEvent('contact_form_start', {
      form_type: 'contact',
      service_category: getServiceCategory(String(values.get('service') ?? '')),
    })
  }

  const handleTurnstileError = useCallback(() => {
    setTurnstileToken('')
    setStatus('The security check could not be loaded. Please refresh the page and try again.')
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (submittingRef.current || !form.reportValidity()) return
    const values = new FormData(form)
    if (!turnstileToken) {
      setStatus('Complete the security check before sending your enquiry.')
      return
    }
    const serviceCategory = getServiceCategory(String(values.get('service') ?? ''))
    const packageName = getPackageName(String(values.get('package') ?? ''))
    submittingRef.current = true
    setSubmitting(true)
    setStatus('Sending your enquiry…')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'contact',
          turnstileToken,
          name: values.get('name'),
          business: values.get('business'),
          email: values.get('email'),
          phone: values.get('phone'),
          service: values.get('service'),
          package: values.get('package'),
          budget: values.get('budget'),
          details: values.get('details'),
          consent: values.get('consent') === 'on',
        }),
      })
      const result: unknown = await response.json()
      const responseStatus = typeof result === 'object' && result !== null && 'status' in result
        ? result.status
        : undefined
      const errorCode = typeof result === 'object' && result !== null && 'error' in result
        && typeof result.error === 'object' && result.error !== null && 'code' in result.error
        ? result.error.code
        : undefined

      if (response.ok && responseStatus === 'sent') {
        trackAnalyticsEvent('generate_lead', {
          form_type: 'contact',
          service_category: serviceCategory,
          package_name: packageName,
        })
        form.reset()
        setStatus('Your enquiry has been sent. We’ll be in touch within one business day.')
      } else if (responseStatus === 'mocked') {
        setStatus('Test mode: no email has been sent, and this enquiry has not been delivered.')
      } else if (errorCode === 'turnstile_failed' || errorCode === 'turnstile_reused') {
        setStatus('The security check expired or could not be verified. Please complete it again and retry.')
      } else if (errorCode === 'invalid_request') {
        setStatus('Please check the enquiry details and try again.')
      } else if (errorCode === 'rate_limited') {
        setStatus('Too many enquiries have been sent. Please wait a little while and try again.')
      } else if (response.status === 503) {
        setStatus('Email enquiries are temporarily unavailable. You can use the separate WhatsApp option or try again later.')
      } else {
        setStatus('Your enquiry could not be sent. Please try again later.')
      }
    } catch {
      setStatus('Your enquiry could not be sent because of a connection problem. Please try again.')
    } finally {
      submittingRef.current = false
      setSubmitting(false)
      setTurnstileToken('')
      setTurnstileResetVersion((version) => version + 1)
    }
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} onFocusCapture={handleFormFocus} aria-label="Project enquiry form">
      <div className="form-fields">
        <label className="field">Full name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
        <label className="field">Business name<input name="business" autoComplete="organization" placeholder="Your business" /></label>
        <label className="field">Email address<input name="email" type="email" autoComplete="email" required placeholder="you@business.co.za" /></label>
        <label className="field">Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="+27" /></label>
        <label className="field">Website requirements<select name="service" defaultValue={selectedService} required><option value="" disabled>Select a service</option>{services.map((service) => <option key={service}>{service}</option>)}</select></label>
        {selectedPackage && <p className="form-context full-field">Package of interest: <strong>{selectedPackage}</strong></p>}
        <input type="hidden" name="package" value={selectedPackage} />
        <label className="field">Estimated budget<select name="budget" defaultValue=""><option value="">Select a range (optional)</option><option>Under R8,000</option><option>R8,000–R15,000</option><option>R15,000–R25,000</option><option>R25,000+</option><option>Not sure yet</option></select></label>
        <label className="field full-field">Tell us a little about your project<textarea name="details" rows={5} maxLength={2000} placeholder="What does your business do, and what would you like your website to achieve?" /></label>
        <label className="consent-field full-field"><input type="checkbox" name="consent" required />I agree to send these enquiry details to SihleB by email.</label>
      </div>
      <TurnstileWidget
        action="contact"
        resetVersion={turnstileResetVersion}
        onToken={setTurnstileToken}
        onError={handleTurnstileError}
      />
      <button type="submit" className="btn" disabled={submitting}>{submitting ? 'Sending…' : 'Send project enquiry'} <ArrowUpRight size={15} aria-hidden="true" /></button>
      <p className="form-note" role="status" aria-live="polite">{status || 'Your enquiry is sent securely by email. We do not store enquiry submissions in a database.'}</p>
      <a className="line-link" href={createWhatsAppUrl()} target="_blank" rel="noopener noreferrer" data-button-location="contact" onClick={() => trackWhatsAppClick({ button_location: 'contact', cta_type: 'direct_link' })}>Prefer WhatsApp? Chat with SihleB</a>
    </form>
  )
}
