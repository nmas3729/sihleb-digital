'use client'

import { requestAnalyticsPreferences } from '@/lib/analytics'

export function CookieSettingsButton({ label = 'Cookie settings' }: { label?: string }) {
  return (
    <button
      id="cookie-settings-trigger"
      className="cookie-settings-button"
      type="button"
      aria-label={label}
      onClick={requestAnalyticsPreferences}
    >
      {label}
    </button>
  )
}
