'use client'

import { requestAnalyticsPreferences } from '@/lib/analytics'

export function CookieSettingsButton() {
  return (
    <button
      id="cookie-settings-trigger"
      className="cookie-settings-button"
      type="button"
      aria-label="Open cookie settings"
      onClick={requestAnalyticsPreferences}
    >
      Cookie settings
    </button>
  )
}
