'use client'

import { useCallback, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { trackAnalyticsEvent, trackWhatsAppClick } from '@/lib/analytics'
import { TurnstileWidget } from '@/components/turnstile-widget'
import { createWhatsAppUrl } from '@/lib/whatsapp'

export function ExpressEnquiryForm() {
  const [status, setStatus] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileResetVersion, setTurnstileResetVersion] = useState(0)
  const submittingRef = useRef(false)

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
      const responseStatus = typeof result === 'object' && result !== null && 'status' in result
        ? result.status
        : undefined
      const errorCode = typeof result === 'object' && result !== null && 'error' in result
        && typeof result.error === 'object' && result.error !== null && 'code' in result.error
        ? result.error.code
        : undefined

      if (response.ok && responseStatus === 'sent') {
        trackAnalyticsEvent('generate_lead', { form_type: 'express', service_category: 'express' })
        form.reset()
        setStatus('Your SihleB Express enquiry has been sent. We’ll be in touch within one business day.')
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
    <form className="enquiry-form" onSubmit={handleSubmit} aria-label="SihleB Express enquiry">
      <div className="form-fields">
        <label className="field">Name<input name="name" autoComplete="name" required /></label>
        <label className="field">Business name<input name="business" autoComplete="organization" required /></label>
        <label className="field">WhatsApp number<input name="phone" type="tel" autoComplete="tel" required /></label>
        <label className="field">Email<input name="email" type="email" autoComplete="email" required /></label>
        <label className="field">Payment option<select name="payment" defaultValue="" required><option value="" disabled>Select an option</option><option>R4,200 once-off</option><option>R450/month · 12-month plan</option></select></label>
        <label className="field">Layout choice<select name="layout" defaultValue="" required><option value="" disabled>Choose a layout</option><option>Layout 01 — Editorial</option><option>Layout 02 — Split feature</option><option>Layout 03 — Studio grid</option></select></label>
        <label className="consent-field"><input type="checkbox" name="ready" required />I confirm my final text, logo and contact details are ready.</label>
        <label className="consent-field"><input type="checkbox" name="consent" required />I agree to send these enquiry details to SihleB by email.</label>
      </div>
      <TurnstileWidget
        action="express"
        resetVersion={turnstileResetVersion}
        onToken={setTurnstileToken}
        onError={handleTurnstileError}
      />
      <button className="btn" type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Send Express enquiry'} <ArrowUpRight size={15} aria-hidden="true" /></button>
      <p className="form-note" role="status" aria-live="polite">{status || 'Your enquiry is sent securely by email. We do not store enquiry submissions in a database.'}</p>
      <a className="line-link" href={createWhatsAppUrl()} target="_blank" rel="noopener noreferrer" data-button-location="express" onClick={() => trackWhatsAppClick({ button_location: 'express', cta_type: 'direct_link', service_category: 'express' })}>Prefer WhatsApp? Chat with SihleB</a>
    </form>
  )
}
