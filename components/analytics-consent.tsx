'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { GoogleAnalytics } from '@next/third-parties/google'
import {
  canLoadAnalytics,
  GA_ID,
  getButtonLocation,
  getCtaType,
  getAnalyticsConsentSnapshot,
  getPageButtonLocation,
  getPackageName,
  getServerAnalyticsConsentSnapshot,
  getServiceCategory,
  saveAnalyticsConsent,
  setAnalyticsConsentOverride,
  subscribeToAnalyticsConsent,
  trackCtaClick,
  trackWhatsAppClick,
  type AnalyticsConsentChoice,
} from '@/lib/analytics'

declare global {
  interface Window {
    gtag?: (command: 'consent', action: 'update', state: { analytics_storage: 'denied' }) => void
  }
}

export function AnalyticsConsent() {
  const storedConsent = useSyncExternalStore(
    subscribeToAnalyticsConsent,
    getAnalyticsConsentSnapshot,
    getServerAnalyticsConsentSnapshot,
  )
  const [sessionConsent, setSessionConsent] = useState<AnalyticsConsentChoice | null | undefined>(undefined)
  const consent = sessionConsent === undefined ? storedConsent : sessionConsent
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false)

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return
      const anchor = event.target.closest<HTMLAnchorElement>('a[href]')
      if (!anchor) return

      const url = new URL(anchor.href, window.location.href)
      if (url.hostname.toLowerCase() === 'wa.me') {
        const location = getButtonLocation(anchor.dataset.buttonLocation)
          || getPageButtonLocation(window.location.pathname)

        trackWhatsAppClick({
          button_location: location,
          cta_type: location === 'floating' ? 'floating_button' : getCtaType(anchor.dataset.ctaType) ?? 'direct_link',
          service_category: getServiceCategory(anchor.dataset.serviceCategory),
          package_name: getPackageName(anchor.dataset.packageName),
        })
        event.stopImmediatePropagation()
        return
      }

      trackCtaClick(anchor)
    }

    document.addEventListener('click', handleClick, true)
    return () => document.removeEventListener('click', handleClick, true)
  }, [])

  function chooseAnalytics(choice: AnalyticsConsentChoice) {
    const previousChoice = consent
    const saved = saveAnalyticsConsent(choice)
    const nextChoice = choice === 'accepted' && !saved ? null : choice
    setAnalyticsConsentOverride(nextChoice)
    setSessionConsent(nextChoice)
    setIsPreferencesOpen(nextChoice === null)

    if (choice === 'rejected' && previousChoice === 'accepted' && canLoadAnalytics()) {
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
      if (saved) window.location.reload()
    }
  }

  const shouldLoadAnalytics = consent === 'accepted' && canLoadAnalytics()

  return (
    <>
      {shouldLoadAnalytics && <GoogleAnalytics gaId={GA_ID} />}
      {consent === null || isPreferencesOpen ? (
        <section className="cookie-consent" aria-labelledby="cookie-consent-title">
          <div>
            <h2 id="cookie-consent-title">Your privacy choices</h2>
            <p>Optional analytics helps SihleB understand how visitors use this website. It is only enabled after you accept and runs on sihleb.co.za.</p>
          </div>
          <div className="cookie-consent-actions">
            <button type="button" className="cookie-consent-accept" onClick={() => chooseAnalytics('accepted')}>Accept analytics</button>
            <button type="button" className="cookie-consent-reject" onClick={() => chooseAnalytics('rejected')}>Reject analytics</button>
          </div>
        </section>
      ) : consent ? (
        <div className="cookie-settings-row">
          <button type="button" className="cookie-settings-button" aria-label="Open cookie settings" onClick={() => setIsPreferencesOpen(true)}>Cookie settings</button>
        </div>
      ) : null}
      <span className="sr-only" aria-live="polite">
        {consent === 'accepted' ? 'Analytics preference saved: accepted.' : consent === 'rejected' ? 'Analytics preference saved: rejected.' : ''}
      </span>
    </>
  )
}
