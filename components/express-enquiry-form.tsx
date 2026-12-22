'use client'

import { useCallback, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { trackAnalyticsEvent, trackWhatsAppClick } from '@/lib/analytics'
import { TurnstileWidget } from '@/components/turnstile-widget'
import { EnquirySuccessDialog } from '@/components/enquiry-success-dialog'
import { getContactFormApiError } from '@/lib/contact-form-errors'
import { isGenuineEmailDelivery } from '@/lib/enquiry-success'
import { createWhatsAppUrl } from '@/lib/whatsapp'

const expressFieldNames = ['name', 'business', 'phone', 'email', 'payment', 'layout', 'ready', 'consent'] as const

export function ExpressEnquiryForm() {
  const [status, setStatus] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [successDialogOpen, setSuccessDialogOpen] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileResetVersion, setTurnstileResetVersion] = useState(0)
  const submittingRef = useRef(false)
  const sendButtonRef = useRef<HTMLButtonElement>(null)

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

  const handleTurnstileError = useCallback(() => {
    setTurnstileToken('')
    setStatus('The security check could not be loaded. Please refresh the page and try again.')
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (submittingRef.current || !form.reportValidity()) return
    if (!turnstileToken) {
      setStatus('Complete the security check before sending your enquiry.')
      return
    }
    const values = new FormData(form)
    submittingRef.current = true
    setSubmitting(true)
    setStatus('Sending your enquiry…')
    trackAnalyticsEvent('express_enquiry', { form_type: 'express', service_category: 'express' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          formType: 'express',
          turnstileToken,
          name: values.get('name'),
          business: values.get('business'),
          phone: values.get('phone'),
          email: values.get('email'),
          payment: values.get('payment'),
          layout: values.get('layout'),
          ready: values.get('ready') === 'on',
          consent: values.get('consent') === 'on',
        }),
      })
      const result: unknown = await response.json()
      const apiError = getContactFormApiError(result, expressFieldNames)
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
        trackAnalyticsEvent('generate_lead', { form_type: 'express', service_category: 'express' })
        setFieldErrors({})
        form.reset()
        setStatus('Your SihleB Express enquiry has been sent. We’ll be in touch within one business day.')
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
    <form className="enquiry-form" onSubmit={handleSubmit} onChange={handleFieldChange} aria-label="SihleB Express enquiry">
      <div className="form-fields">
        <label className="field">Name<input name="name" autoComplete="name" required minLength={2} maxLength={100} aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? 'express-name-error' : undefined} />{fieldErrors.name && <span className="field-error" id="express-name-error">{fieldErrors.name}</span>}</label>
        <label className="field">Business name<input name="business" autoComplete="organization" required maxLength={120} aria-invalid={Boolean(fieldErrors.business)} aria-describedby={fieldErrors.business ? 'express-business-error' : undefined} />{fieldErrors.business && <span className="field-error" id="express-business-error">{fieldErrors.business}</span>}</label>
        <label className="field">WhatsApp number<input name="phone" type="tel" autoComplete="tel" required maxLength={40} aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? 'express-phone-error' : undefined} />{fieldErrors.phone && <span className="field-error" id="express-phone-error">{fieldErrors.phone}</span>}</label>
        <label className="field">Email<input name="email" type="email" autoComplete="email" required maxLength={254} aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'express-email-error' : undefined} />{fieldErrors.email && <span className="field-error" id="express-email-error">{fieldErrors.email}</span>}</label>
        <label className="field">Payment option<select name="payment" defaultValue="" required aria-invalid={Boolean(fieldErrors.payment)} aria-describedby={fieldErrors.payment ? 'express-payment-error' : undefined}><option value="" disabled>Select an option</option><option>R4,200 once-off</option><option>R450/month · 12-month plan</option></select>{fieldErrors.payment && <span className="field-error" id="express-payment-error">{fieldErrors.payment}</span>}</label>
        <label className="field">Layout choice<select name="layout" defaultValue="" required aria-invalid={Boolean(fieldErrors.layout)} aria-describedby={fieldErrors.layout ? 'express-layout-error' : undefined}><option value="" disabled>Choose a layout</option><option>Layout 01 — Editorial</option><option>Layout 02 — Split feature</option><option>Layout 03 — Studio grid</option></select>{fieldErrors.layout && <span className="field-error" id="express-layout-error">{fieldErrors.layout}</span>}</label>
        <label className="consent-field"><input type="checkbox" name="ready" required aria-invalid={Boolean(fieldErrors.ready)} aria-describedby={fieldErrors.ready ? 'express-ready-error' : undefined} /><span>I confirm my final text, logo and contact details are ready.</span>{fieldErrors.ready && <span className="field-error" id="express-ready-error">{fieldErrors.ready}</span>}</label>
        <label className="consent-field"><input type="checkbox" name="consent" required aria-invalid={Boolean(fieldErrors.consent)} aria-describedby={fieldErrors.consent ? 'express-consent-error' : undefined} /><span>I agree to send these enquiry details to SihleB by email.</span>{fieldErrors.consent && <span className="field-error" id="express-consent-error">{fieldErrors.consent}</span>}</label>
      </div>
      <TurnstileWidget
        action="express"
        resetVersion={turnstileResetVersion}
        onToken={setTurnstileToken}
        onError={handleTurnstileError}
      />
      <button ref={sendButtonRef} className="btn" type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Send Express enquiry'} <ArrowUpRight size={15} aria-hidden="true" /></button>
      <p className="form-note" role="status" aria-live="polite">{status || 'Your enquiry is sent securely by email. We do not store enquiry submissions in a database.'}</p>
      <a className="line-link" href={createWhatsAppUrl()} target="_blank" rel="noopener noreferrer" data-button-location="express" onClick={() => trackWhatsAppClick({ button_location: 'express', cta_type: 'direct_link', service_category: 'express' })}>Prefer WhatsApp? Chat with SihleB</a>
    </form>
    <EnquirySuccessDialog open={successDialogOpen} onOpenChange={setSuccessDialogOpen} returnFocusRef={sendButtonRef} />
    </>
  )
}
