'use client'

import { useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { createWhatsAppUrl } from '@/lib/whatsapp'
import { isWebsiteAuditErrorResponse, isWebsiteAuditResult } from '@/lib/website-audit-types'
import type { WebsiteAuditCheck, WebsiteAuditResult } from '@/lib/website-audit-types'

const progressStages = [
  'Opening website...',
  'Checking mobile and speed...',
  'Reviewing SEO and answer signals...',
  'Checking WhatsApp and contact routes...',
  'Preparing your report...',
]

function prepareWebsiteUrl(value: string) {
  const input = value.trim()
  if (!input || input.length > 2048) return null

  const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(input) ? input : `https://${input}`
  try {
    const url = new URL(candidate)
    if ((url.protocol !== 'https:' && url.protocol !== 'http:') || url.username || url.password) return null
    url.search = ''
    url.hash = ''
    return url.href
  } catch {
    return null
  }
}

function checkStatusLabel(check: WebsiteAuditCheck) {
  if (check.status === 'not_assessed') return 'Not assessed'
  if (check.status === 'not_applicable') return 'Not applicable'
  return check.passed ? 'Passed' : 'Needs attention'
}

function gradeClass(grade: WebsiteAuditResult['grade']) {
  if (grade === null) return ''
  if (grade === 'Strong') return 'is-strong'
  if (grade === 'Needs Attention') return 'is-attention'
  return 'is-critical'
}

export function WebsiteCheckClient() {
  const [url, setUrl] = useState('')
  const [authorised, setAuthorised] = useState(false)
  const [honeypot, setHoneypot] = useState('')
  const [isScanning, setIsScanning] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<WebsiteAuditResult | null>(null)
  const submitting = useRef(false)
  const urlInput = useRef<HTMLInputElement>(null)
  const results = useRef<HTMLElement>(null)
  const resultsHeading = useRef<HTMLHeadingElement>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) return

    const normalizedUrl = prepareWebsiteUrl(url)
    if (!normalizedUrl) {
      setError('Enter a valid HTTP or HTTPS website address. A scheme such as https:// will be added when omitted.')
      urlInput.current?.focus()
      return
    }
    if (!authorised) {
      setError('Confirm that you own this website or are authorised to check its public URL.')
      return
    }

    submitting.current = true
    setIsScanning(true)
    setError('')
    setResult(null)

    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15_000)

    try {
      const response = await fetch('/api/website-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: normalizedUrl, consent: authorised, honeypot }),
        cache: 'no-store',
        credentials: 'omit',
        signal: controller.signal,
      })
      let payload: unknown
      try {
        payload = await response.json()
      } catch {
        setError('The checker returned an unexpected response. Please try again.')
        return
      }

      if (response.ok && isWebsiteAuditResult(payload)) {
        setResult(payload)
        requestAnimationFrame(() => {
          resultsHeading.current?.focus()
          results.current?.scrollIntoView({ block: 'start' })
        })
        return
      }
      if (isWebsiteAuditErrorResponse(payload)) {
        setError(payload.error.message)
        return
      }
      setError('The checker returned an unexpected response. Please try again.')
    } catch {
      setError(controller.signal.aborted
        ? 'The request took too long. Please try again.'
        : 'The checker could not be reached. Check your connection and try again.')
    } finally {
      window.clearTimeout(timeout)
      submitting.current = false
      setIsScanning(false)
    }
  }

  function resetCheck() {
    setUrl('')
    setAuthorised(false)
    setHoneypot('')
    setError('')
    setResult(null)
    urlInput.current?.focus()
  }

  function printReport() {
    window.print()
  }

  return (
    <div className="website-check-tool">
      <form className="website-check-form" onSubmit={handleSubmit} aria-label="Free website check form">
        <label className="field" htmlFor="website-check-url">
          Website URL
          <input
            ref={urlInput}
            id="website-check-url"
            name="url"
            type="text"
            inputMode="url"
            autoCapitalize="none"
            autoComplete="url"
            spellCheck={false}
            maxLength={2048}
            placeholder="https://yourbusiness.co.za"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            required
            aria-describedby="website-check-url-help"
            disabled={isScanning}
          />
        </label>
        <p id="website-check-url-help" className="website-check-help">
          Enter a public page URL. We remove query strings and fragments before requesting the page.
        </p>
        <label className="website-check-authorisation">
          <input
            type="checkbox"
            name="consent"
            checked={authorised}
            onChange={(event) => setAuthorised(event.target.checked)}
            required
            disabled={isScanning}
          />
          <span>I own this website or am authorised to check its public URL.</span>
        </label>
        <div className="website-check-honeypot" aria-hidden="true">
          <label htmlFor="website-check-website">Leave this field empty</label>
          <input
            id="website-check-website"
            name="website"
            type="text"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <button className="btn website-check-submit" type="submit" disabled={isScanning}>
          {isScanning ? 'Checking website...' : 'Check My Website'}
        </button>
        <p className="website-check-privacy">
          We request the public page you enter and follow limited redirects only after validating each destination. No name, email or phone number is collected. This app does not save an audit record. The URL is processed temporarily for the scan; hosting-level request logs depend on the hosting configuration.
        </p>
      </form>

      {isScanning && (
        <section className="website-check-progress" aria-labelledby="website-check-progress-title">
          <h3 id="website-check-progress-title">Your website check is in progress</h3>
          <progress aria-label="Website check in progress" />
          <p role="status" aria-live="polite">The server is inspecting the returned page. Results appear when the scan is complete; individual stages are not marked complete early.</p>
          <ol>
            {progressStages.map((stage, index) => <li key={stage}><span>{String(index + 1).padStart(2, '0')}</span>{stage}</li>)}
          </ol>
        </section>
      )}

      {error && (
        <div className="website-check-error" role="alert">
          <p>{error}</p>
          <button type="button" className="line-link" onClick={() => { setError(''); urlInput.current?.focus() }}>Try again</button>
        </div>
      )}

      {result && (
        <p className="website-check-live-status" role="status" aria-live="polite" aria-atomic="true">
          Website check complete. {result.score === null
            ? 'No overall score could be calculated because no checks were applicable.'
            : `Your score is ${result.score} out of 100. ${result.grade}.`}
          {' '}The results are displayed below.
        </p>
      )}

      {result && (
        <section ref={results} className="website-check-results" aria-labelledby="website-check-results-title" tabIndex={-1}>
          <div className={`website-check-overview ${gradeClass(result.grade)}`}>
            <div className="website-check-score">
              <span>Website check score</span>
              <strong aria-label={result.score === null ? 'Score unavailable' : `${result.score} out of 100`}>
                {result.score ?? '—'}
              </strong>
              <span>{result.score === null ? 'No score available' : 'out of 100'}</span>
            </div>
            <div className="website-check-summary">
              <span className="website-check-grade">{result.grade ?? 'Not scored'}</span>
              <h2 ref={resultsHeading} id="website-check-results-title" tabIndex={-1}>Your preliminary results</h2>
              <p>This automated check reflects signals found in the public HTML returned for this page. It is not a full audit and does not predict rankings or business results.</p>
              <dl>
                <div><dt>Checked URL</dt><dd><code>{result.url}</code></dd></div>
                {result.finalUrl !== result.url && <div><dt>Final URL after redirects</dt><dd><code>{result.finalUrl}</code></dd></div>}
                <div><dt>Audit date</dt><dd><time dateTime={result.checkedAt}>{new Date(result.checkedAt).toLocaleDateString('en-ZA', { dateStyle: 'long' })}</time></dd></div>
                <div><dt>HTML response time</dt><dd>{result.responseTimeMs} ms, including DNS lookup and redirects</dd></div>
              </dl>
            </div>
          </div>

          <div className="website-check-category-grid">
            {result.categories.map((category) => {
              const passedCount = category.checks.filter((check) => check.status === 'passed').length
              const attentionCount = category.checks.filter((check) => check.status === 'failed').length
              const notApplicableCount = category.checks.filter((check) => check.status === 'not_applicable').length
              const notAssessedCount = category.checks.filter((check) => check.status === 'not_assessed').length
              return (
                <article className="website-check-category" key={category.name}>
                  <div className="website-check-category-heading">
                    <div>
                      <h3>{category.name}</h3>
                      <p>{category.maxPoints === 0
                        ? 'No applicable checks'
                        : `${passedCount} passed · ${attentionCount} need attention${notApplicableCount ? ` · ${notApplicableCount} not applicable` : ''}${notAssessedCount ? ` · ${notAssessedCount} not assessed` : ''}`}
                      </p>
                    </div>
                    {category.maxPoints === 0
                      ? <strong aria-label={`${category.name}: no applicable checks`}>—</strong>
                      : <strong>{category.awardedPoints}<span>/{category.maxPoints}</span></strong>}
                  </div>
                  {category.maxPoints > 0 && (
                    <progress value={category.awardedPoints} max={category.maxPoints} aria-label={`${category.name}: ${category.awardedPoints} out of ${category.maxPoints}`} />
                  )}
                  <div className="website-check-checks">
                    {category.checks.map((check) => (
                      <details className={`website-check-check is-${check.status}`} key={check.name}>
                        <summary>
                          <span>{checkStatusLabel(check)}: {check.name}</span>
                          <span>{check.awardedPoints}/{check.maxPoints}</span>
                        </summary>
                        <p>{check.explanation}</p>
                        <p><strong>Suggested next step:</strong> {check.recommendation}</p>
                      </details>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>

          {result.topPriorities.length > 0 && (
            <section className="website-check-priorities" aria-labelledby="website-check-priorities-title">
              <span className="eyebrow">Start here</span>
              <h2 id="website-check-priorities-title">Three priorities to review</h2>
              <ol>
                {result.topPriorities.map((priority) => (
                  <li key={priority.name}>
                    <div><h3>{priority.name}</h3><p>{priority.explanation}</p><p><strong>Suggested next step:</strong> {priority.recommendation}</p></div>
                    <span>{priority.maxPoints} points</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="website-check-conversion" aria-labelledby="website-check-conversion-title">
            <div>
              <span className="eyebrow">Need a hand with the next step?</span>
              <h2 id="website-check-conversion-title">Want us to fix these issues for you?</h2>
              <p>Let SihleB Digital Studio help you improve your website&apos;s performance, search visibility and customer enquiry experience. We&apos;ll confirm the project scope before quoting.</p>
            </div>
            <div className="website-check-actions">
              <a
                className="btn"
                href={createWhatsAppUrl(`Hi SihleB, I just completed a website check on ${result.finalUrl}${result.score === null ? ' but no score could be calculated because no checks were applicable' : ` and received a score of ${result.score}/100`}. I would like help improving my website.`)}
                target="_blank"
                rel="noopener noreferrer"
                data-button-location="services"
                data-cta-type="service_enquiry"
                data-service-category="seo_optimisation"
              >
                Discuss my results on WhatsApp
              </a>
              <Link className="line-link" href="/pricing">View website pricing</Link>
              <Link className="line-link" href="/contact">Contact SihleB</Link>
            </div>
          </section>

          <div className="website-check-report-actions">
            <button type="button" className="line-link" onClick={printReport}>Print / Save PDF Report</button>
            <button type="button" className="line-link" onClick={resetCheck}>Check Another Website</button>
          </div>
        </section>
      )}
    </div>
  )
}
