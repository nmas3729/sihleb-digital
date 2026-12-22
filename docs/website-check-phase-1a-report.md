# Website Check — Phase 1A Implementation Report

## Scope

Implemented the public, single-page website check locally in the SihleB Digital Studio Next.js application. No database, lead administration, email delivery, production infrastructure, DNS, Coolify configuration, or deployment was added or changed.

The checker requests public HTML only. It does not execute scripts, crawl linked pages, load assets, log in, submit forms, or alter the checked website. A visitor must confirm they own the website or are authorised to check it. Results are returned to the browser and are not persisted by this application.

## Files changed for this phase

- `app/api/website-audit/route.ts` — bounded JSON API, authorization and honeypot validation, no-store responses, and process-local request/concurrency limits.
- `app/website-check/page.tsx` — public page, metadata, scope explanation, score guide, and FAQs.
- `components/website-check-client.tsx` — accessible URL and authorization form, progress and error states, results, priorities, print/reset controls, and consultation links.
- `lib/website-audit.ts` — URL and destination validation, DNS checks and socket pinning, safe redirect handling, bounded HTTP retrieval, and scoring.
- `lib/website-audit-types.ts` — response types and runtime response guards.
- `lib/website-audit.test.mjs` — offline security, response-limit, timeout, redirect, scoring, and result tests.
- `app/globals.css` — responsive, result, progress, error, and print styles.
- `app/sitemap.ts` and `components/site-footer.tsx` — discovery links for `/website-check`.
- `package.json` and `pnpm-lock.yaml` — added Cheerio 1.2.0 for parsing returned HTML.

The worktree already contained uncommitted GA4, SEO, and competitive-roadmap changes from prior work. They were preserved; this report does not claim those files as changes made for Phase 1A.

## Implementation and safeguards

- Only HTTP and HTTPS URLs on standard ports are accepted. Credentials, local/reserved hostnames, and non-public IP literals are rejected. Query strings and fragments are removed before retrieval.
- DNS is resolved before each request. The scan is rejected if any answer is non-public, and the connection is pinned to a validated address to prevent a second DNS lookup from changing the destination.
- Redirects are followed manually, with each destination validated again; at most three redirects are followed.
- Request bodies are limited to 4 KiB, URL input to 2,048 characters, HTML responses to 2 MiB, and the scan to 10 seconds. Only `text/html` and `application/xhtml+xml` with identity encoding are supported.
- Returned HTML is parsed with Cheerio. Scripts and linked resources are not executed or fetched.
- Scores are divided into Technical & Mobile (25), SEO & Answer-Readiness (30), Conversion & Contact Signals (30), and Trust & Compliance (15). The score is a preliminary indication only; it does not establish legal compliance, predict rankings, or guarantee business outcomes.
- No audit URL, page content, score, or form data is sent to analytics. The result-page WhatsApp CTA uses the existing consent-gated `whatsapp_click` integration with allowlisted, non-personal event parameters.
- The form does not collect a name, email address, or phone number. The checked URL is processed temporarily; hosting-level request logs remain dependent on the eventual hosting configuration.
- The local rate limiter allows up to 30 requests per process per hour and two concurrent scans per process. It does not identify visitors by IP and is not shared across multiple application instances.

## Verification results

| Check | Result |
| --- | --- |
| `pnpm exec tsc --noEmit` | Passed |
| `pnpm lint` | Passed |
| `node --experimental-strip-types --test lib/website-audit.test.mjs` | Passed: 10 tests |
| `git diff --check` | Passed |
| `pnpm build` | Passed; `/website-check` is statically generated and `/api/website-audit` is a Node route handler |
| Local production-server browser check | Rendered `/website-check`; successfully scanned `https://example.com` and displayed a result |
| API rejection checks | Loopback target rejected with 422; missing authorization with 403; populated honeypot with 400 |
| Mobile layout | At the browser's 360 px viewport, document and body widths were 360 px; no horizontal overflow |
| Consent behavior | Accept/reject choices persisted in local and session storage; preferences could be reopened; no GA resources loaded on localhost |

Private-address rejection, mixed public/private DNS answers, redirect revalidation and limits, response-size and compression rejection, timeout handling, and score behavior were verified with offline tests. No request was made to a private or loopback destination. The public example-site check confirms local end-to-end retrieval only; it does not verify the live Google Analytics property or production hosting behavior.

The test command emits Node's `MODULE_TYPELESS_PACKAGE_JSON` warning because the repository package does not declare module type. The tests pass; changing the repository-wide module type was outside this phase.

## Limitations and outstanding risks

1. **Production abuse protection:** the in-memory limits are process-local, reset on restart, and do not coordinate across replicas. Do not expose this checker publicly at scale without a trusted edge or distributed rate limiter. Upstash is not installed or verified as configured.
2. **Network egress:** production should restrict outbound traffic to public destinations and monitor the application route. The application-level validation and DNS pinning are defense-in-depth, not a substitute for infrastructure egress controls.
3. **Compatibility:** sites requiring JavaScript execution, browser challenges, non-HTML responses, compressed responses, or more than 2 MiB of HTML may not be assessable.
4. **Assessment limits:** checks inspect one returned HTML page only. They do not validate page content, accessibility, schema correctness, actual form delivery, legal compliance, performance metrics beyond response time, or search outcomes.
5. **Analytics validation:** localhost is intentionally outside the analytics-enabled production host. No GA4 request was sent during local testing; Google Tag Assistant and GA4 DebugView were not used. Live property measurement remains unverified.

## Later production preparation in Coolify

No Coolify access or configuration was performed. Before separately approving production activation:

1. Review and approve this implementation and its limitations.
2. Configure an edge/distributed rate limit appropriate to expected use. Only rely on client IP information supplied by a verified trusted proxy; do not trust arbitrary forwarded headers.
3. Confirm outbound network policy blocks private, loopback, link-local, and metadata-service destinations, and that HTTPS certificate validation and application timeouts work in the hosting environment.
4. Deploy only after separate owner approval, then test safe public targets, rejection cases, rate limits, logs, and resource use in the approved environment.
5. Do not assume Redis, Upstash, a database, or any other external service is available; provision and approve any such dependency separately if needed.

No production URL, environment variable, DNS record, or service was changed as part of this work.
