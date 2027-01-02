'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

const TRUSTINDEX_SCRIPT_SRC =
  'https://cdn.trustindex.io/loader.js?82e7f08882998265e6062e0ed84'
const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/contrib/112822725102216966942/reviews?hl=en-GB'

const tiDateFormatter = new Intl.DateTimeFormat('en-ZA', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Africa/Johannesburg',
})

export function applyRealTrustindexDates(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.ti-review-item').forEach((item) => {
    const dateEl = item.querySelector<HTMLElement>(
      '.ti-date:not(.ti-date-comment)',
    )
    if (!dateEl) return

    const timestamp = item.getAttribute('data-time')
    const unixSeconds = Number(timestamp)
    if (!timestamp || !Number.isFinite(unixSeconds) || unixSeconds <= 0) {
      dateEl.classList.remove('ti-date-real')
      if (dateEl.hasChildNodes()) dateEl.replaceChildren()
      return
    }

    const posted = new Date(unixSeconds * 1000)
    if (Number.isNaN(posted.getTime())) {
      dateEl.classList.remove('ti-date-real')
      if (dateEl.hasChildNodes()) dateEl.replaceChildren()
      return
    }

    const dateTime = posted.toISOString().slice(0, 10)
    const formattedDate = tiDateFormatter.format(posted)
    const existingTime = dateEl.querySelector('time')
    if (
      existingTime?.dateTime === dateTime
      && existingTime.textContent === formattedDate
    ) {
      dateEl.classList.add('ti-date-real')
      return
    }

    const time = document.createElement('time')
    time.dateTime = dateTime
    time.textContent = formattedDate
    dateEl.replaceChildren(time)
    dateEl.classList.add('ti-date-real')
  })
}

function formatReviewDate(value?: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined

  const date = new Date(`${value}T12:00:00.000Z`)
  if (
    Number.isNaN(date.getTime())
    || date.toISOString().slice(0, 10) !== value
  ) {
    return undefined
  }

  return tiDateFormatter.format(date)
}

export type FallbackReview = {
  author: string
  rating: number
  quote: string
  /** Source review date in YYYY-MM-DD format; omit it when unavailable. */
  date?: string
  source?: string
}

export const VERIFIED_FALLBACK_REVIEWS: readonly FallbackReview[] = [
  {
    author: 'Simon B',
    rating: 5,
    quote:
      'We needed a website that looked the part, plus a simpler way to handle day-to-day admin. SihleB Digital Studio nailed both. They connected our site directly to a user-friendly web app for our CRM, quoting, and invoicing, making our whole workflow feel effortless.',
    source: 'Google Review',
  },
  {
    author: 'Usavedme116',
    rating: 5,
    quote:
      'SihleB Digital Studio delivered a clean, fast turnaround on our web setup and kept communication straightforward. Pricing and monthly care options were clear upfront, and the site works well on mobile. Definitely ask upfront about content deadlines and change limits so timelines stay smooth.',
    source: 'Google Review',
  },
]

declare global {
  interface Window {
    renderTrustindexWidgets?: () => void
    tiWidgetInstances?: Array<{ resize: () => void }>
  }
}

type TrustindexReviewsProps = {
  fallbackReviews?: readonly FallbackReview[]
}

export function TrustindexReviews({
  fallbackReviews = VERIFIED_FALLBACK_REVIEWS,
}: TrustindexReviewsProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [widgetReady, setWidgetReady] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const normalize = (value?: string | null) =>
      (value ?? '').trim().toLowerCase()

    const deduplicateReviews = () => {
      const widgetContainer = container.querySelector('.ti-widget-container')
      if (!widgetContainer) return

      widgetContainer.querySelectorAll('.ti-review-item').forEach((item) => {
        const name = item.querySelector('.ti-name')?.textContent?.trim() ?? ''
        if (/^nmas\b/i.test(name)) item.remove()
      })

      const groups = new Map<string, Element[]>()
      widgetContainer
        .querySelectorAll('.ti-review-item:not(.ti-cloned)')
        .forEach((item) => {
          const name = normalize(item.querySelector('.ti-name')?.textContent)
          const text = normalize(
            item.querySelector('.ti-review-text-container')?.textContent,
          )
          const key = JSON.stringify([name, text])
          const group = groups.get(key)
          if (group) group.push(item)
          else groups.set(key, [item])
        })

      let removedDuplicate = false
      groups.forEach((group) => {
        if (group.length < 2) return
        const keep =
          group.find((item) => item.classList.contains('source-Google')) ??
          group[0]
        group.forEach((item) => {
          if (item === keep) return
          item.remove()
          removedDuplicate = true
        })
      })

      if (removedDuplicate) {
        window.tiWidgetInstances?.forEach((widget) => widget.resize())
      }
    }

    const markReadyIfMounted = () => {
      if (container.querySelector('.ti-widget-container .ti-review-item')) {
        deduplicateReviews()
        setWidgetReady(true)
      }
    }

    const processWidget = () => {
      applyRealTrustindexDates(container)
      markReadyIfMounted()
    }

    const observer = new MutationObserver(processWidget)
    observer.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
    })
    window.addEventListener('widget-ready', processWidget)

    const alreadyInitialized = Boolean(
      container.querySelector('[data-ti-widget-inited], .ti-widget'),
    )

    if (!alreadyInitialized) {
      const script = document.createElement('script')
      script.src = TRUSTINDEX_SCRIPT_SRC
      script.async = true
      script.defer = true
      container.appendChild(script)

      if (typeof window.renderTrustindexWidgets === 'function') {
        window.renderTrustindexWidgets()
      }
    }

    queueMicrotask(processWidget)

    return () => {
      observer.disconnect()
      window.removeEventListener('widget-ready', processWidget)
      container.innerHTML = ''
    }
  }, [])

  return (
    <div className="w-full">
      <div ref={containerRef} className="w-full" />

      {!widgetReady && (
        <div
          className="ti-fallback"
          data-trustindex-fallback="true"
          aria-label="Google reviews summary"
        >
          {fallbackReviews.length > 0 ? (
            <div className="review-grid">
              {fallbackReviews.map((review) => {
                const formattedDate = formatReviewDate(review.date)
                return (
                  <article
                    key={`${review.author}-${review.date ?? review.quote.slice(0, 24)}`}
                    className="review-card"
                  >
                    <p
                      className="review-rating"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {'★'.repeat(Math.max(0, Math.min(5, Math.round(review.rating))))}
                      {'☆'.repeat(5 - Math.max(0, Math.min(5, Math.round(review.rating))))}
                      {review.source ? ` · ${review.source}` : ' · Google Review'}
                    </p>
                    <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
                    <p>
                      {review.author}
                      {formattedDate && (
                        <>
                          {' · '}
                          <time dateTime={review.date}>{formattedDate}</time>
                        </>
                      )}
                    </p>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="review-card" style={{ minHeight: 'auto', marginTop: '24px' }}>
              <p className="review-rating">★★★★★ · Rated 5 stars on Google</p>
              <blockquote>
                Verified client reviews for SihleB Digital Studio are loading here. You can also
                read our reviews directly on Google.
              </blockquote>
              <p>
                <Link
                  className="line-link"
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Read our Google reviews <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
