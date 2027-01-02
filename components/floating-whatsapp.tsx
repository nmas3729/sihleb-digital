'use client'

import { usePathname } from 'next/navigation'
import { resolveRegionalPath } from '@/data/regional-offers'
import { WHATSAPP_NUMBER } from '@/lib/whatsapp'

export function FloatingWhatsApp() {
  if (resolveRegionalPath(usePathname())) return null

  return (
    <a
      className="floating-whatsapp"
      href={`https://wa.me/${WHATSAPP_NUMBER}`}
      data-button-location="floating"
      data-cta-type="floating_button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg className="whatsapp-icon" width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
        <path fill="#FFFFFF" d="M16.1 3C8.9 3 3 8.7 3 15.8c0 2.3.6 4.5 1.8 6.4L3.1 29l7-1.8c1.8 1 3.8 1.5 6 1.5 7.2 0 13.1-5.7 13.1-12.9S23.3 3 16.1 3Zm0 23.3c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.2 1.1 1.1-4-.3-.4a10.1 10.1 0 0 1-1.6-5.6c0-5.8 4.8-10.5 10.7-10.5S26.8 10 26.8 15.8 22 26.3 16.1 26.3Zm5.9-7.8c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-1.9-.9-3.1-1.7-4.3-3.8-.3-.5.3-.5.9-1.6.1-.2.1-.4 0-.6-.1-.2-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8 0 1.7 1.2 3.3 1.4 3.5.2.2 2.4 3.7 5.9 5.2 2.2 1 3.1 1.1 4.2.9.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3Z"/>
      </svg>
    </a>
  )
}
