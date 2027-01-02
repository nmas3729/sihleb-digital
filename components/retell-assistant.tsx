'use client'

import { useState } from 'react'

const RETELL_WIDGET_URL = 'https://dashboard.retellai.com/retell-widget.js'
const RETELL_WIDGET_ID = 'retell-widget'

export function RetellAssistant() {
  const publicKey = process.env.NEXT_PUBLIC_RETELL_PUBLIC_KEY?.trim() ?? ''
  const voiceAgentId = process.env.NEXT_PUBLIC_RETELL_VOICE_AGENT_ID?.trim() ?? ''
  const chatAgentId = process.env.NEXT_PUBLIC_RETELL_CHAT_AGENT_ID?.trim() ?? ''
  const [status, setStatus] = useState('')

  if (!publicKey || !voiceAgentId) return null

  function openAssistant() {
    const existingScript = document.getElementById(RETELL_WIDGET_ID)
    if (existingScript) {
      setStatus('AI assistant ready.')
      return
    }

    const script = document.createElement('script')
    script.id = RETELL_WIDGET_ID
    script.src = RETELL_WIDGET_URL
    script.type = 'module'
    script.async = true
    script.dataset.publicKey = publicKey
    script.dataset.agentId = chatAgentId
    script.dataset.voiceAgentId = voiceAgentId
    script.dataset.voicePublicKey = publicKey
    script.onload = () => setStatus('AI assistant ready.')
    script.onerror = () => setStatus('The AI assistant could not load. Please try again.')
    document.body.appendChild(script)
  }

  return (
    <div>
      <button type="button" className="btn" onClick={openAssistant}>Test our AI enquiry assistant</button>
      {status && <p className="form-note" role="status">{status}</p>}
    </div>
  )
}
