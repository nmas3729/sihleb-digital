'use client'

import { useRef, useState, type FocusEvent, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { getPackageName, getServiceCategory, trackAnalyticsEvent, trackWhatsAppClick } from '@/lib/analytics'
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
  const hasTrackedStart = useRef(false)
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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const values = new FormData(form)
    const message = [
      'Hi SihleB, I would like to discuss a website project.',
      `Name: ${values.get('name')}`,
      `Business: ${values.get('business') || 'Not provided'}`,
      `Email: ${values.get('email')}`,
      `Phone: ${values.get('phone') || 'Not provided'}`,
      `Service: ${values.get('service')}`,
      `Package: ${values.get('package') || 'Not specified'}`,
      `Budget: ${values.get('budget') || 'Not sure yet'}`,
      `Project details: ${values.get('details') || 'I would like to discuss my requirements.'}`,
    ].join('\n')

    const serviceCategory = getServiceCategory(String(values.get('service') ?? ''))
    const packageName = getPackageName(String(values.get('package') ?? ''))
    trackAnalyticsEvent('contact_enquiry_draft', {
      form_type: 'contact',
      service_category: serviceCategory,
      package_name: packageName,
    })
    trackWhatsAppClick({
      button_location: 'contact',
      cta_type: 'form_submit',
      service_category: serviceCategory,
      package_name: packageName,
    })
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
    setStatus('WhatsApp opened with your enquiry draft. Review the details and press Send there; no server-side email has been sent.')
    form.reset()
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
        <label className="consent-field full-field"><input type="checkbox" name="consent" required />I agree to send these enquiry details to SihleB through WhatsApp.</label>
      </div>
      <button type="submit" className="btn">Prepare project enquiry <ArrowUpRight size={15} aria-hidden="true" /></button>
      <p className="form-note" role="status" aria-live="polite">{status || 'Preview only: this prepares a WhatsApp draft for you to review and send. It does not deliver a server-side email or store your details; future production email delivery is not active here.'}</p>
    </form>
  )
}
