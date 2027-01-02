'use client'

import type { FormEvent } from 'react'
import type { IndustryEntry } from '@/data/industries/types'
import { createWhatsAppUrl } from '@/lib/whatsapp'

export function IndustryQuotePreview({ industry }: { industry: IndustryEntry }) {
  function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const details = industry.quoteFields.map((field) => {
      const value = String(values.get(field.name) ?? '').trim()
      return value ? `${field.label}: ${value}` : ''
    }).filter(Boolean)
    const message = [
      `Hi SihleB, I would like to discuss ${industry.name} website planning.`,
      `Industry: ${industry.name}`,
      'Enquiry route: industry sample quote form',
      ...details,
    ].join('\n')
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <form className="form-fields" onSubmit={submitEnquiry}>
      {industry.quoteFields.map((field) => (
        <label className="field" key={field.name}>
          {field.label}
          <input
            autoComplete="off"
            name={field.name}
            placeholder={field.placeholder}
            required
            type={field.type}
          />
        </label>
      ))}
      <button className="btn full-field" type="submit">
        Prepare WhatsApp enquiry
      </button>
      <p className="fine-print full-field">
        This sample form prepares a message for you to review and send in WhatsApp.
      </p>
    </form>
  )
}
