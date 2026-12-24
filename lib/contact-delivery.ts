import { Resend } from 'resend'
import { getSafeErrorDetails, logContactDiagnostic } from './contact-diagnostics.ts'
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
    ['Consent to contact', enquiry.consent ? 'Yes' : 'No'],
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
    ['Selected plan', enquiry.plan],
  ]
}

function formatEmail(enquiry: Enquiry) {
  const fields = getEnquiryFields(enquiry)
  const identity = enquiry.formType === 'contact'
    ? {
      prefix: '🔴 [CONTACT ENQUIRY]',
      badge: 'CONTACT ENQUIRY',
      accent: '#DC2626',
      heading: 'New website project enquiry',
    }
    : {
      prefix: '🟢 [MANAGED WEBSITE PLAN ENQUIRY]',
      badge: 'MANAGED WEBSITE PLAN ENQUIRY',
      accent: '#166534',
      heading: 'New SihleB Managed Website Plan enquiry',
    }

  return {
    subject: `${identity.prefix} ${identity.heading}${enquiry.formType === 'managed-plan' ? ` — ${enquiry.plan}` : ''}`,
    text: `${identity.prefix}\n\n${fields.map(([label, value]) => `${label}: ${value}`).join('\n')}`,
    html: `<div style="font-family:Arial,sans-serif;color:#1f2937;line-height:1.5"><div style="background-color:${identity.accent};color:#fff;padding:16px 20px"><span style="display:inline-block;background-color:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.5);padding:5px 9px;font-size:12px;font-weight:700">${identity.badge}</span><h1 style="margin:10px 0 0;font-size:20px">${identity.heading}</h1></div><table>${fields.map(([label, value]) => `<tr><th align="left">${escapeHtml(label)}</th><td>${escapeHtml(value).replaceAll('\n', '<br>')}</td></tr>`).join('')}</table></div>`,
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
  const sensitiveValues = [
    config.resendApiKey,
    config.contactEmail,
    config.resendFromEmail,
    ...Object.values(enquiry).filter((value): value is string => typeof value === 'string'),
  ]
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

    if (error) {
      logContactDiagnostic('error', 'resend_provider_error', getSafeErrorDetails(error, sensitiveValues))
      throw new EnquiryDeliveryError()
    }
    if (!data?.id) {
      logContactDiagnostic('error', 'resend_provider_error', {
        errorName: 'ResendResponseError',
        errorMessage: 'Missing email ID',
      })
      throw new EnquiryDeliveryError()
    }
    return 'sent'
  } catch (error) {
    if (error instanceof EnquiryDeliveryError) throw error
    logContactDiagnostic('error', 'resend_exception', getSafeErrorDetails(error, sensitiveValues))
    throw new EnquiryDeliveryError()
  }
}
