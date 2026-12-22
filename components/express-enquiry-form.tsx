'use client'

import { FormEvent, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { trackAnalyticsEvent, trackWhatsAppClick } from '@/lib/analytics'
import { createWhatsAppUrl } from '@/lib/whatsapp'

export function ExpressEnquiryForm() {
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const values = new FormData(form)
    const message = [
      'Hi SihleB, I would like to request a SihleB Express website.',
      `Name: ${values.get('name')}`,
      `Business: ${values.get('business')}`,
      `WhatsApp number: ${values.get('phone')}`,
      `Email: ${values.get('email')}`,
      `Payment option: ${values.get('payment')}`,
      `Layout choice: ${values.get('layout')}`,
      `Final text, logo and contact details ready: ${values.get('ready') ? 'Yes' : 'No'}`,
    ].join('\n')

    trackAnalyticsEvent('express_enquiry', { form_type: 'express', service_category: 'express' })
    trackWhatsAppClick({ button_location: 'express', cta_type: 'form_submit', service_category: 'express' })
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
    setStatus('WhatsApp opened with your enquiry draft. Review the details and press Send there; no server-side email has been sent.')
    form.reset()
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
        <label className="consent-field"><input type="checkbox" name="consent" required />I agree to send these enquiry details to SihleB through WhatsApp.</label>
      </div>
      <button className="btn" type="submit">Prepare Express enquiry <ArrowUpRight size={15} aria-hidden="true" /></button>
      <p className="form-note" role="status" aria-live="polite">{status || 'Preview only: this prepares a WhatsApp draft for you to review and send. It does not deliver a server-side email or store your details; future production email delivery is not active here.'}</p>
    </form>
  )
}
