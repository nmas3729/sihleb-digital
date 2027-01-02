'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { GoogleAnalytics } from '@next/third-parties/google'
import { usePathname } from 'next/navigation'
import {
  canLoadAnalytics,
  ANALYTICS_PREFERENCES_EVENT,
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
import { resolveRegionalPath } from '@/data/regional-offers'

declare global {
  interface Window {
    gtag?: (command: 'consent', action: 'update', state: { analytics_storage: 'denied' }) => void
  }
}

export function AnalyticsConsent() {
  const regionalPath = resolveRegionalPath(usePathname())
  const isArabicRegional = regionalPath?.locale === 'ar'
  const storedConsent = useSyncExternalStore(
    subscribeToAnalyticsConsent,
    getAnalyticsConsentSnapshot,
    getServerAnalyticsConsentSnapshot,
  )
  const [sessionConsent, setSessionConsent] = useState<AnalyticsConsentChoice | null | undefined>(undefined)
  const consent = sessionConsent === undefined ? storedConsent : sessionConsent
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false)
  const consentSectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (isPreferencesOpen) consentSectionRef.current?.focus()
  }, [isPreferencesOpen])

  useEffect(() => {
    function handleOpenPreferences() {
      setIsPreferencesOpen(true)
    }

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
    window.addEventListener(ANALYTICS_PREFERENCES_EVENT, handleOpenPreferences)
    return () => {
      document.removeEventListener('click', handleClick, true)
      window.removeEventListener(ANALYTICS_PREFERENCES_EVENT, handleOpenPreferences)
    }
  }, [])

  function chooseAnalytics(choice: AnalyticsConsentChoice) {
    const previousChoice = consent
    const saved = saveAnalyticsConsent(choice)
    const nextChoice = choice === 'accepted' && !saved ? null : choice
    setAnalyticsConsentOverride(nextChoice)
    setSessionConsent(nextChoice)
    setIsPreferencesOpen(nextChoice === null)

    if (nextChoice !== null) {
      requestAnimationFrame(() => document.getElementById('cookie-settings-trigger')?.focus())
    }

    if (choice === 'rejected' && previousChoice === 'accepted' && canLoadAnalytics()) {
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
      if (saved) window.location.reload()
    }
  }

  const shouldLoadAnalytics = consent === 'accepted' && canLoadAnalytics()
  const privacyTitle = regionalPath
    ? isArabicRegional ? 'خيارات الخصوصية' : 'Your privacy choices'
    : 'Your privacy choices'
  const privacyDescription = regionalPath
    ? isArabicRegional
      ? 'تساعد التحليلات الاختيارية SihleB على فهم كيفية استخدام الزوار لهذا الموقع. لا تُفعّل إلا بعد موافقتك.'
      : 'Optional analytics helps SihleB understand how visitors use this website. It is only enabled after you accept.'
    : 'Optional analytics helps SihleB understand how visitors use this website. It is only enabled after you accept and runs on sihleb.co.za.'
  const acceptLabel = isArabicRegional ? 'قبول التحليلات' : 'Accept analytics'
  const rejectLabel = isArabicRegional ? 'رفض التحليلات' : 'Reject analytics'

  return (
    <>
      {shouldLoadAnalytics && <GoogleAnalytics gaId={GA_ID} />}
      {consent === null || isPreferencesOpen ? (
        <section
          ref={consentSectionRef}
          className="cookie-consent"
          aria-labelledby="cookie-consent-title"
          tabIndex={-1}
          dir={regionalPath ? (isArabicRegional ? 'rtl' : 'ltr') : undefined}
          lang={regionalPath?.locale}
        >
          <div>
            <h2 id="cookie-consent-title" dir={regionalPath ? (isArabicRegional ? 'rtl' : 'ltr') : undefined}>
              {privacyTitle}
            </h2>
            <p dir={regionalPath ? (isArabicRegional ? 'rtl' : 'ltr') : undefined} lang={regionalPath?.locale}>
              {privacyDescription}
            </p>
          </div>
          <div className="cookie-consent-actions">
            <button type="button" className="cookie-consent-accept" onClick={() => chooseAnalytics('accepted')}>{acceptLabel}</button>
            <button type="button" className="cookie-consent-reject" onClick={() => chooseAnalytics('rejected')}>{rejectLabel}</button>
          </div>
        </section>
      ) : null}
      <span className="sr-only" aria-live="polite" lang={regionalPath?.locale}>
        {consent === 'accepted'
          ? isArabicRegional ? 'تم حفظ تفضيل التحليلات: موافق.' : 'Analytics preference saved: accepted.'
          : consent === 'rejected'
            ? isArabicRegional ? 'تم حفظ تفضيل التحليلات: مرفوض.' : 'Analytics preference saved: rejected.'
            : ''}
      </span>
    </>
  )
}
