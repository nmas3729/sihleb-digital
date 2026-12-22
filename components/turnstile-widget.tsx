'use client'

import Script from 'next/script'
import { useCallback, useEffect, useRef, useState } from 'react'

type TurnstileWidgetProps = {
  action: 'contact' | 'managed-plan'
  resetVersion: number
  onToken: (token: string) => void
  onError: () => void
}

type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      action: string
      callback: (token: string) => void
      'expired-callback': () => void
      'error-callback': () => void
    },
  ) => string
  reset: (widgetId?: string) => void
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() ?? ''

export function TurnstileWidget({ action, resetVersion, onToken, onError }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<string | null>(null)
  const [scriptLoaded, setScriptLoaded] = useState(false)

  const setEmptyToken = useCallback(() => onToken(''), [onToken])

  useEffect(() => {
    if (!siteKey) {
      if (process.env.NODE_ENV !== 'production') onToken(`local-test-${window.crypto.randomUUID()}`)
      return
    }

    const turnstile = window.turnstile
    const container = containerRef.current
    if (!turnstile || !container || !scriptLoaded) return

    if (widgetIdRef.current) {
      turnstile.reset(widgetIdRef.current)
      setEmptyToken()
      return
    }

    widgetIdRef.current = turnstile.render(container, {
      sitekey: siteKey,
      action,
      callback: onToken,
      'expired-callback': setEmptyToken,
      'error-callback': onError,
    })

    return () => {
      if (widgetIdRef.current) turnstile.remove(widgetIdRef.current)
      widgetIdRef.current = null
    }
  }, [action, onError, onToken, resetVersion, scriptLoaded, setEmptyToken])

  if (!siteKey) {
    return process.env.NODE_ENV === 'production'
      ? <p className="form-note">The security check is not configured. Please try again later.</p>
      : <p className="form-note">Local security-check mock; live mode requires a configured Turnstile site key.</p>
  }

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={() => setScriptLoaded(true)}
        onError={onError}
      />
      <div ref={containerRef} aria-label="Spam protection security check" />
    </>
  )
}
