'use client'

import { useCallback, useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { getPackageName, getServiceCategory, trackAnalyticsEvent, trackWhatsAppClick } from '@/lib/analytics'
import { TurnstileWidget } from '@/components/turnstile-widget'
import { EnquirySuccessDialog } from '@/components/enquiry-success-dialog'
import { getContactFormApiError } from '@/lib/contact-form-errors'
import { isGenuineEmailDelivery } from '@/lib/enquiry-success'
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
const contactFieldNames = ['name', 'business', 'email', 'phone', 'service', 'package', 'budget', 'details', 'consent'] as const

type EnquiryFormProps = { initialService?: string; initialPackage?: string }

export function EnquiryForm({ initialService, initialPackage }: EnquiryFormProps) {
  const [status, setStatus] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [successDialogOpen, setSuccessDialogOpen] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileResetVersion, setTurnstileResetVersion] = useState(0)
  const hasTrackedStart = useRef(false)
  const submittingRef = useRef(false)
  const sendButtonRef = useRef<HTMLButtonElement>(null)
  const selectedService = services.find((service) => service === initialService) ?? ''
  const selectedPackage = packages.find((packageName) => packageName === initialPackage) ?? ''

  function handleFieldChange(event: ChangeEvent<HTMLFormElement>) {
    const target = event.target
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement)) return
    if (!fieldErrors[target.name]) return

    setFieldErrors((current) => {
      const next = { ...current }
      delete next[target.name]
      return next
    })
    setStatus('')
  }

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
      const apiError = getContactFormApiError(result, contactFieldNames)
      const responseStatus = typeof result === 'object' && result !== null && 'status' in result
        ? result.status
        : undefined
      const firstInvalidFieldName = Object.keys(apiError.fields)[0]

      if (firstInvalidFieldName) {
        setFieldErrors(apiError.fields)
        setStatus(apiError.message ?? 'Please correct the highlighted fields.')
        const firstInvalidField = form.elements.namedItem(firstInvalidFieldName)
        if (firstInvalidField instanceof HTMLElement) firstInvalidField.focus()
      } else if (isGenuineEmailDelivery(response.ok, responseStatus)) {
        trackAnalyticsEvent('generate_lead', {
          form_type: 'contact',
          service_category: serviceCategory,
          package_name: packageName,
        })
        setFieldErrors({})
        form.reset()
        setStatus('Your enquiry has been sent. We’ll be in touch within one business day.')
        setSuccessDialogOpen(true)
      } else if (responseStatus === 'mocked') {
        setStatus('Test mode: no email has been sent, and this enquiry has not been delivered.')
      } else if (apiError.code === 'turnstile_failed' || apiError.code === 'turnstile_reused') {
        setStatus('The security check expired or could not be verified. Please complete it again and retry.')
      } else if (apiError.code === 'validation_error') {
        setStatus(apiError.message ?? 'Please correct the highlighted fields.')
      } else if (apiError.code === 'invalid_request') {
        setStatus('Please check the enquiry details and try again.')
      } else if (apiError.code === 'rate_limited') {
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
    <>
    <form className="enquiry-form" onSubmit={handleSubmit} onChange={handleFieldChange} onFocusCapture={handleFormFocus} aria-label="Project enquiry form">
      <div className="form-fields">
        <label className="field">Full name<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your name" aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined} />{fieldErrors.name && <span className="field-error" id="contact-name-error">{fieldErrors.name}</span>}</label>
        <label className="field">Business name<input name="business" autoComplete="organization" maxLength={120} placeholder="Your business" aria-invalid={Boolean(fieldErrors.business)} aria-describedby={fieldErrors.business ? 'contact-business-error' : undefined} />{fieldErrors.business && <span className="field-error" id="contact-business-error">{fieldErrors.business}</span>}</label>
        <label className="field">Email address<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@business.co.za" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined} />{fieldErrors.email && <span className="field-error" id="contact-email-error">{fieldErrors.email}</span>}</label>
        <label className="field">Phone number<input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+27" aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? 'contact-phone-error' : undefined} />{fieldErrors.phone && <span className="field-error" id="contact-phone-error">{fieldErrors.phone}</span>}</label>
        <label className="field">Website requirements<select name="service" defaultValue={selectedService} required aria-invalid={Boolean(fieldErrors.service)} aria-describedby={fieldErrors.service ? 'contact-service-error' : undefined}><option value="" disabled>Select a service</option>{services.map((service) => <option key={service}>{service}</option>)}</select>{fieldErrors.service && <span className="field-error" id="contact-service-error">{fieldErrors.service}</span>}</label>
        {selectedPackage && <p className="form-context full-field">Package of interest: <strong>{selectedPackage}</strong></p>}
        <input type="hidden" name="package" value={selectedPackage} />
        {fieldErrors.package && <span className="field-error full-field" id="contact-package-error">{fieldErrors.package}</span>}
        <label className="field">Estimated budget<select name="budget" defaultValue="" aria-invalid={Boolean(fieldErrors.budget)} aria-describedby={fieldErrors.budget ? 'contact-budget-error' : undefined}><option value="">Select a range (optional)</option><option>Under R8,000</option><option>R8,000–R15,000</option><option>R15,000–R25,000</option><option>R25,000+</option><option>Not sure yet</option></select>{fieldErrors.budget && <span className="field-error" id="contact-budget-error">{fieldErrors.budget}</span>}</label>
        <label className="field full-field">Tell us a little about your project<textarea name="details" rows={5} maxLength={2000} placeholder="What does your business do, and what would you like your website to achieve?" aria-invalid={Boolean(fieldErrors.details)} aria-describedby={fieldErrors.details ? 'contact-details-error' : undefined} />{fieldErrors.details && <span className="field-error" id="contact-details-error">{fieldErrors.details}</span>}</label>
        <label className="consent-field full-field"><input type="checkbox" name="consent" required aria-invalid={Boolean(fieldErrors.consent)} aria-describedby={fieldErrors.consent ? 'contact-consent-error' : undefined} /><span>I agree to send these enquiry details to SihleB by email.</span>{fieldErrors.consent && <span className="field-error" id="contact-consent-error">{fieldErrors.consent}</span>}</label>
      </div>
      <TurnstileWidget
        action="contact"
        resetVersion={turnstileResetVersion}
        onToken={setTurnstileToken}
        onError={handleTurnstileError}
      />
      <button ref={sendButtonRef} type="submit" className="btn" disabled={submitting}>{submitting ? 'Sending…' : 'Send project enquiry'} <ArrowUpRight size={15} aria-hidden="true" /></button>
      <p className="form-note" role="status" aria-live="polite">{status || 'Your enquiry is sent securely by email. We do not store enquiry submissions in a database.'}</p>
      <a className="line-link" href={createWhatsAppUrl()} target="_blank" rel="noopener noreferrer" data-button-location="contact" onClick={() => trackWhatsAppClick({ button_location: 'contact', cta_type: 'direct_link' })}>Prefer WhatsApp? Chat with SihleB</a>
    </form>
    <EnquirySuccessDialog open={successDialogOpen} onOpenChange={setSuccessDialogOpen} returnFocusRef={sendButtonRef} />
    </>
  )
}
