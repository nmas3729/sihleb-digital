'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { createWhatsAppUrl } from '@/lib/whatsapp'

export function FloatingWhatsApp() {
  const [isObstructingContent, setIsObstructingContent] = useState(false)
  const [placement, setPlacement] = useState('bottom-right')

  useEffect(() => {
    let scheduledFrame = 0
    const checkOverlap = () => {
      window.cancelAnimationFrame(scheduledFrame)
      scheduledFrame = window.requestAnimationFrame(() => {
        const link = document.querySelector<HTMLAnchorElement>('.floating-whatsapp')
        if (!link) return

        const contentSelectors = 'h1, h2, h3, p, li, blockquote, img, a, button, input, select, textarea, summary'
        const placements = ['bottom-right', 'bottom-left', 'top-right', 'top-left']
        const hasContentOverlap = (candidate: string) => {
          link.dataset.placement = candidate
          const bounds = link.getBoundingClientRect()
          const samplePoints = [
            [bounds.left + 3, bounds.top + 3],
            [bounds.right - 3, bounds.top + 3],
            [bounds.left + 3, bounds.bottom - 3],
            [bounds.right - 3, bounds.bottom - 3],
            [(bounds.left + bounds.right) / 2, (bounds.top + bounds.bottom) / 2],
          ]
          return samplePoints.some(([x, y]) =>
            document.elementsFromPoint(x, y).some((element) =>
              element !== link &&
              !link.contains(element) &&
              element.closest('main, .site-header') !== null &&
              element.matches(contentSelectors),
            ),
          )
        }

        if (document.activeElement === link) {
          setIsObstructingContent(false)
          return
        }

        const safePlacement = placements.find((candidate) => !hasContentOverlap(candidate))
        if (safePlacement) {
          setPlacement(safePlacement)
          setIsObstructingContent(false)
        } else {
          setIsObstructingContent(true)
        }
      })
    }

    checkOverlap()
    const observedRegions = [document.querySelector('main'), document.querySelector('.site-header')]
      .filter((region): region is Element => region !== null)
    const observer = new MutationObserver(checkOverlap)
    for (const region of observedRegions) {
      observer.observe(region, {
        childList: true,
        characterData: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'aria-expanded'],
      })
    }
    window.addEventListener('scroll', checkOverlap, { passive: true })
    window.addEventListener('resize', checkOverlap)

    return () => {
      window.cancelAnimationFrame(scheduledFrame)
      observer?.disconnect()
      window.removeEventListener('scroll', checkOverlap)
      window.removeEventListener('resize', checkOverlap)
    }
  }, [])

  return (
    <a
      className={`floating-whatsapp${isObstructingContent ? ' is-obstructing-content' : ''}`}
      data-placement={placement}
      href={createWhatsAppUrl()}
      data-button-location="floating"
      data-cta-type="floating_button"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with SihleB on WhatsApp"
      aria-hidden={isObstructingContent}
      tabIndex={isObstructingContent ? -1 : undefined}
    >
      <svg className="whatsapp-icon" width="24" height="24" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="16" fill="#25D366" />
        <path fill="#FFFFFF" d="M16.1 3C8.9 3 3 8.7 3 15.8c0 2.3.6 4.5 1.8 6.4L3.1 29l7-1.8c1.8 1 3.8 1.5 6 1.5 7.2 0 13.1-5.7 13.1-12.9S23.3 3 16.1 3Zm0 23.3c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4.2 1.1 1.1-4-.3-.4a10.1 10.1 0 0 1-1.6-5.6c0-5.8 4.8-10.5 10.7-10.5S26.8 10 26.8 15.8 22 26.3 16.1 26.3Zm5.9-7.8c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-1.9-.9-3.1-1.7-4.3-3.8-.3-.5.3-.5.9-1.6.1-.2.1-.4 0-.6-.1-.2-.8-1.9-1.1-2.6-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8 0 1.7 1.2 3.3 1.4 3.5.2.2 2.4 3.7 5.9 5.2 2.2 1 3.1 1.1 4.2.9.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3Z"/>
      </svg>
      <span>WhatsApp</span>
      <ArrowUpRight className="whatsapp-external-icon" size={14} aria-hidden="true" />
    </a>
  )
}
