'use client'

import { useEffect, useRef } from 'react'

export default function TrustindexWidget() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    if (container.querySelector('script, .ti-widget')) return

    container.innerHTML = ''

    const script = document.createElement('script')
    script.src = 'https://cdn.trustindex.io/loader.js?27d8039888094902a4564f96a7e'
    script.async = true
    script.defer = true

    container.appendChild(script)

    const removeStrayWidgets = () => {
      document.querySelectorAll('.ti-widget').forEach((widget) => {
        if (!container.contains(widget)) widget.remove()
      })
    }

    const observer = new MutationObserver(removeStrayWidgets)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      container.innerHTML = ''
      removeStrayWidgets()
    }
  }, [])

  return <div ref={containerRef} className="w-full" />
}
