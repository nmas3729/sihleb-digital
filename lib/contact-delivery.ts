import { Resend } from 'resend'
import type { LiveContactConfig, EmailMode } from './contact-env.ts'
import type { Enquiry } from './contact-validation.ts'

export class EnquiryDeliveryError extends Error {
  constructor() {
    super('The enquiry could not be delivered.')
    this.name = 'EnquiryDeliveryError'
  }
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function getEnquiryFields(enquiry: Enquiry): Array<[string, string]> {
  const shared: Array<[string, string]> = [
    ['Name', enquiry.name],
    ['Business', enquiry.business || 'Not provided'],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone || 'Not provided'],
  ]

  if (enquiry.formType === 'contact') {
    return [
      ...shared,
      ['Service', enquiry.service],
      ['Package', enquiry.package || 'Not specified'],
      ['Budget', enquiry.budget || 'Not specified'],
      ['Project details', enquiry.details || 'Not provided'],
    ]
  }

  return [
    ...shared,
    ['Payment option', enquiry.payment],
    ['Layout choice', enquiry.layout],
  ]
}

function formatEmail(enquiry: Enquiry) {
  const fields = getEnquiryFields(enquiry)
  return {
    subject: enquiry.formType === 'express' ? 'New SihleB Express enquiry' : 'New website project enquiry',
    text: fields.map(([label, value]) => `${label}: ${value}`).join('\n'),
    html: `<table>${fields.map(([label, value]) => `<tr><th align="left">${escapeHtml(label)}</th><td>${escapeHtml(value).replaceAll('\n', '<br>')}</td></tr>`).join('')}</table>`,
  }
}

export async function deliverEnquiry(
  enquiry: Enquiry,
  mode: EmailMode,
  config?: LiveContactConfig,
): Promise<'sent' | 'mocked'> {
  if (mode === 'test') return 'mocked'
  if (mode !== 'live' || !config) throw new EnquiryDeliveryError()

  const email = formatEmail(enquiry)
  try {
    const resend = new Resend(config.resendApiKey)
    const { data, error } = await resend.emails.send({
      from: config.resendFromEmail,
      to: config.contactEmail,
      replyTo: enquiry.email,
      subject: email.subject,
      text: email.text,
      html: email.html,
    }, { signal: AbortSignal.timeout(8000) })

    if (error || !data?.id) throw new EnquiryDeliveryError()
    return 'sent'
  } catch {
    throw new EnquiryDeliveryError()
  }
}
