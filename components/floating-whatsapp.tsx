'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { createWhatsAppUrl } from '@/lib/whatsapp'

export function FloatingWhatsApp() {
  const [isObstructingContent, setIsObstructingContent] = useState(false)

  useEffect(() => {
    let scheduledFrame = 0
    const checkOverlap = () => {
      window.cancelAnimationFrame(scheduledFrame)
      scheduledFrame = window.requestAnimationFrame(() => {
        const link = document.querySelector<HTMLAnchorElement>('.floating-whatsapp')
        if (!link) return

        const bounds = link.getBoundingClientRect()
        const samplePoints = [
          [bounds.left + 3, bounds.top + 3],
          [bounds.right - 3, bounds.top + 3],
          [bounds.left + 3, bounds.bottom - 3],
          [bounds.right - 3, bounds.bottom - 3],
          [(bounds.left + bounds.right) / 2, (bounds.top + bounds.bottom) / 2],
        ]
        const contentSelectors = 'h1, h2, h3, p, li, blockquote, img, a, button, input, select, textarea, summary'
        const overlapsContent = document.activeElement !== link && samplePoints.some(([x, y]) =>
          document.elementsFromPoint(x, y).some((element) =>
            element !== link && !link.contains(element) && element.closest('main') !== null && element.matches(contentSelectors),
          ),
        )

        setIsObstructingContent(overlapsContent)
      })
    }

    checkOverlap()
    window.addEventListener('scroll', checkOverlap, { passive: true })
    window.addEventListener('resize', checkOverlap)

    return () => {
      window.cancelAnimationFrame(scheduledFrame)
      window.removeEventListener('scroll', checkOverlap)
      window.removeEventListener('resize', checkOverlap)
    }
  }, [])

  return (
    <a
      className={`floating-whatsapp${isObstructingContent ? ' is-obstructing-content' : ''}`}
      href={createWhatsAppUrl()}
      data-button-location="floating"
      data-cta-type="floating_button"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with SihleB on WhatsApp"
      aria-hidden={isObstructingContent}
      tabIndex={isObstructingContent ? -1 : undefined}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20.4 11.8a8.4 8.4 0 0 1-12.5 7.3L3.6 20.2l1.1-4.2a8.4 8.4 0 1 1 15.7-4.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M8.3 7.6c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.3.1.5-.1.7l-.5.6c-.2.2-.2.4-.1.6.4.8 1 1.5 1.7 2 .7.5 1.4.9 2.2 1.1.3.1.5 0 .7-.2l.8-1c.2-.2.4-.3.7-.2l1.7.8c.3.1.5.3.5.5 0 .3-.1 1.3-.8 1.8-.6.5-1.5.7-2.4.5-1-.2-2.3-.7-3.8-1.8-1.3-.9-2.3-2.1-2.9-3.3-.5-1-.6-1.8-.3-2.5.1-.4.3-.9.5-1.3Z" fill="currentColor"/>
      </svg>
      <span>WhatsApp</span>
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  )
}
