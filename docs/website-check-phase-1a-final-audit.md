# Website Check Phase 1A — Final Audit

**Audit date:** 22 December 2026
**Scope:** Local repository and local runtime only
**Verdict:** **FAIL — not ready for approval as complete or production-ready**

The main check flow builds and works locally, but the print report is hidden by its print stylesheet, reserved IPv6 documentation addresses pass the address filter, and the published Privacy Policy's PageSpeed statement does not match this repository's scanner. The score display also counts an unassessed image check as passed. Resolve these issues and obtain owner/legal review before production activation or Phase 1B.

No application or configuration files were changed. The only file created by this audit is this requested report. No commit, push, deployment, production access, `test.sihleb.co.za` visit, or message send occurred.

## 1. Files and implementation areas inspected

Requested files:

- [`app/website-check/page.tsx`](../app/website-check/page.tsx)
- [`components/website-check-client.tsx`](../components/website-check-client.tsx)
- [`app/api/website-audit/route.ts`](../app/api/website-audit/route.ts)
- [`lib/website-audit.ts`](../lib/website-audit.ts)
- [`lib/website-audit.test.mjs`](../lib/website-audit.test.mjs)
- [`components/site-footer.tsx`](../components/site-footer.tsx)
- [`app/sitemap.ts`](../app/sitemap.ts)
- [`app/globals.css`](../app/globals.css)
- [`package.json`](../package.json)
- [`docs/website-check-phase-1a-report.md`](./website-check-phase-1a-report.md)

Related areas:

- [`components/analytics-consent.tsx`](../components/analytics-consent.tsx), [`lib/analytics.ts`](../lib/analytics.ts), and [`lib/whatsapp.ts`](../lib/whatsapp.ts)
- [`app/layout.tsx`](../app/layout.tsx), [`components/site-header.tsx`](../components/site-header.tsx), [`lib/seo.ts`](../lib/seo.ts), and [`lib/website-audit-types.ts`](../lib/website-audit-types.ts)
- [`components/marketing-pages.tsx`](../components/marketing-pages.tsx) for the Privacy and Cookie Policies
- [`docs/ga4-implementation-report.md`](./ga4-implementation-report.md)

## 2. Scoring verification

The individual weights and category totals match the requested arithmetic:

| Category | Check weights | Sum |
| --- | --- | ---: |
| Technical & Mobile | HTTPS 10 + viewport 8 + response time 7 | 25 |
| SEO & Answer-Readiness | title 8 + description 8 + exactly one non-empty H1 6 + both OpenGraph fields 4 + parseable JSON-LD 4 | 30 |
| Conversion & Contact | WhatsApp 10 + telephone 8 + form/mailto 7 + first-section CTA 5 | 30 |
| Trust & Compliance | privacy/terms link 8 + image alt coverage above 70% 7 | 15 |
| **Total** |  | **100** |

The implementation sums each check into its category and then sums the categories into the displayed score ([`lib/website-audit.ts`](../lib/website-audit.ts#L567), [`lib/website-audit.ts`](../lib/website-audit.ts#L580)). In the browser run on `https://example.com`, individual findings summed to 32, category scores were 25 + 0 + 0 + 7, and the displayed score was 32. The page displayed three priorities.

The grade function uses `>= 80` for Strong and `>= 50` for Needs Attention ([`lib/website-audit.ts`](../lib/website-audit.ts#L431)). A local, in-memory audit calculation returned:

| Score | Grade |
| ---: | --- |
| 80 | Strong |
| 79 | Needs Attention |
| 50 | Needs Attention |
| 49 | Critical |

The existing tests also confirm 100 is Strong, 79 is Needs Attention, malformed JSON-LD fails, and a missing first main section is labelled `not_assessed`.

### Scoring/display issue

When there are no informative images, Image alt coverage is marked `not_applicable` but awarded all 7 points. The category summary also counts `not_applicable` as “passed” ([`components/website-check-client.tsx`](../components/website-check-client.tsx#L227)); the browser result for `example.com` showed “1 passed” while the detail correctly said “Not applicable: Image alt coverage 7/7.” The existing test explicitly expects `passed: true` and 7 points for this status. Thus the total does equal the sum shown, but the category summary presents an unavailable check as a confirmed success and a page with no informative images receives full credit for that check.

Conversely, when no first main-content section exists, the CTA check is explicitly `not_assessed`, but awards zero points, which still lowers the total. It is not shown as a confirmed failure, but the score does not distinguish the missing assessment from a failed check. These neutral/unavailable scoring rules need an owner-approved, consistently presented policy.

Other heuristic limits visible in source: JSON-LD is only checked for parseable object data, not schema validity; contact-route detection only finds any form or mailto link; telephone detection only checks for a non-empty `tel:` value; and the CTA check uses a text keyword list within the first main section. The page discloses several, but not all, of these limitations.

## 3. WhatsApp conversion path

Completed a successful scan of `https://example.com?audit_test=1#fragment`. The result normalized the URL to `https://example.com/`, removed the query and fragment, and reported 32/100.

The rendered results link was:

```text
https://wa.me/27714664935?text=<percent-encoded-message>
```

Decoded message:

> Hi SihleB, I just completed a website check on https://example.com/ and received a score of 32/100. I would like help improving my website.

The number matches the shared `WHATSAPP_NUMBER` in [`lib/whatsapp.ts`](../lib/whatsapp.ts); the `text` parameter is encoded, and the link uses `target="_blank"` with `rel="noopener noreferrer"`. It was visible at 1440 px desktop and 375 px mobile widths. The Pricing and Contact links were also present. No WhatsApp page was opened and no message was sent.

The test message contained only the generic example domain and score. Query strings and fragments were absent. The checked URL's path is retained, however, so a visitor who enters a path containing an identifier could carry that path into the prefilled draft; the query and fragment are stripped, but paths are not. The URL/message are not passed to the custom GA event.

Source-level duplicate check: the CTA has no local `onClick`; the single root consent component installs one delegated click listener, calls `trackWhatsAppClick`, and stops event propagation ([`components/analytics-consent.tsx`](../components/analytics-consent.tsx#L50), [`components/analytics-consent.tsx`](../components/analytics-consent.tsx#L63)). The result CTA has only its `data-*` metadata ([`components/website-check-client.tsx`](../components/website-check-client.tsx#L278)). This indicates one custom event per click in source. A live GA event count could not be verified because analytics is disabled on the local host and the measurement ID is unset locally.

## 4. SSRF and DNS protection

### Verified protections

- URL normalization accepts only HTTP(S), rejects credentials, non-standard ports, local/reserved hostname suffixes, and known non-public IP literals; query and fragment are removed.
- The IPv4 blocklist covers private, loopback, link-local, shared-address, multicast, documentation, benchmarking and other selected special ranges.
- IPv6 is limited to `2000::/3`, with `2001::/23`, `2001:db8::/32`, and `2002::/16` excluded. Loopback, ULA, link-local, multicast, IPv4-compatible/mapped, and other addresses outside global unicast are rejected.
- DNS answers are resolved before connecting; zero or more than 64 answers, family mismatches, and any non-public answer cause rejection. A mixed public/private DNS answer was rejected in the offline test without calling the mocked request function.
- Redirect responses are handled manually. Each target is normalized and revalidated; three redirects are allowed, and a mocked redirect to loopback was rejected before a second request.
- The socket lookup is pinned to the first validated address. For a hostname, the original host remains in request options and is supplied as TLS `servername`; Node therefore retains the hostname for TLS verification and the HTTP Host header. A live safe HTTPS request to `example.com` succeeded. The HTTP Host header itself was verified by source inspection, not by a separate echo-server test.
- Only `text/html` and `application/xhtml+xml` with identity encoding are accepted. Both declared and streamed response bodies are bounded at 2 MiB. The scan timeout is 10 seconds and is passed through DNS resolution and the request signal.
- Requests use GET. The scanner does not execute returned JavaScript, fetch linked assets, submit forms, or interact with the target page.
- Error responses are generic. Safe tests returned a generic 502 for a non-HTML public target and generic 422 responses for IPv4 and IPv6 loopback. The route logs a generic unexpected-error message without including the error or stack.

### Security gap: reserved IPv6 range

The source does not exclude the IPv6 documentation prefix `3fff::/20`. A local classifier-only test returned:

```text
isPublicAddress("3fff::1") === true
```

No connection to that address was attempted. It is a reserved/documentation range and should not be accepted as a public destination. This means the address filter does not currently satisfy the requirement to reject all reserved IPv6 ranges. A maintained special-purpose-address policy or complete explicit exclusions are needed, followed by a regression test.

The manual blocklists are not a network egress control. Public addresses can still expose public-facing internal/admin services, and an unusual production route could make a nominally public destination reach internal infrastructure. Restrict outbound network access independently.

## 5. Rate limiting and egress readiness

The API uses process-global in-memory counters: 30 requests per process per hour and two active scans per process ([`app/api/website-audit/route.ts`](../app/api/website-audit/route.ts#L7)). There is no per-client-IP key and no trusted-proxy configuration.

- With multiple instances, each instance has its own independent count; effective capacity grows with instance count, and request distribution can bypass any one instance's limit.
- Restarting a process resets its counters and active-scan count.
- A single client can consume the shared per-process quota and deny later visitors.
- The application does not trust forwarded-IP headers, which avoids spoofable client-IP rate limiting but means it cannot provide per-visitor throttling.

**Production recommendation:** do not rely on this mechanism as abuse protection. Before activation, use an approved edge/distributed rate limit based on client IP only when that IP is supplied by a verified trusted proxy. Add outbound firewall/egress rules to deny private, loopback, link-local, multicast, reserved and cloud metadata destinations over both IPv4 and IPv6, including metadata endpoints, in addition to application validation. Verify those controls in the approved hosting environment. No Redis/Upstash service was installed or configured.

## 6. User experience, accessibility, and responsive checks

| Area | Local observation |
| --- | --- |
| Initial state | `/website-check` loaded with a labelled URL field, unchecked authorization checkbox, explanatory scope text, FAQs, and footer links. After clearing browser storage, the analytics-choice banner appeared without a preselected choice. |
| URL validation | `ftp://example.com` produced a visible validation alert without scanning. A controlled API request to `127.0.0.1` and a separate `::1` request returned 422 before any outbound connection. |
| Loading | A temporary in-browser delay showed the progress region, `role="status"` text and indeterminate progress bar; the submit button was disabled while scanning. The stage labels are not falsely marked complete. |
| Successful result | Safe `example.com` scan returned 200, rendered four category cards, individual findings, three priorities and the WhatsApp/Pricing/Contact CTAs. |
| Failed request | `example.com/robots.txt` returned a generic `site_unavailable` 502; no internal address or stack was exposed. |
| Retry/reset | “Try again” cleared the alert and focused the URL input. “Check Another Website” cleared the URL, unchecked authorization, removed results and focused the URL input. |
| FAQ | Native `<details>` FAQ expanded by click. |
| Keyboard/focus | First Tab focused the visible “Skip to main content” link. Inputs, checkbox, links, report buttons and FAQ summaries have visible focus styling. |
| Screen-reader feedback | The form has an accessible name; input and authorization are labelled; progress has an accessible label/status; errors use `role="alert"`; results use labelled sections and progress bars. **After a successful scan, focus remained on `BODY`; results are only scrolled into view, not focused or announced in a live region.** This may leave screen-reader users unaware that results appeared. |
| Desktop/mobile | At browser viewport `innerWidth` 1440 and 375, document/body scroll widths were 1425 and 360 respectively (the difference is the scrollbar); neither had horizontal overflow. The WhatsApp CTA was visible at both widths. |
| Images/console | Both rendered logo images completed with non-zero natural widths. No application JavaScript error was observed in the successful flow; Next emitted a CSS preload timing warning. Two deliberately instrumented browser fetch attempts were aborted by the test harness, then the page was reloaded and the normal flow passed. |

### Print/save-PDF failure

The print stylesheet hides `.website-check-tool-section` ([`app/globals.css`](../app/globals.css#L453)). The results are nested inside that same section. In print media, computed style showed the parent as `display: none`, the results child as `display: block`, but `checkVisibility()` false. A child cannot override a hidden parent, so the score and findings are absent from Print / Save PDF. The button calls `window.print()`, but the resulting report is not printable in the current implementation. This is a blocking acceptance issue.

## 7. GA4 consent and event review

- GA is centralized through `NEXT_PUBLIC_GA_ID` and `GoogleAnalytics`; it is rendered only after an `accepted` choice, with a non-empty ID, HTTPS, and exact hostname `sihleb.co.za` ([`lib/analytics.ts`](../lib/analytics.ts#L4), [`lib/analytics.ts`](../lib/analytics.ts#L101), [`components/analytics-consent.tsx`](../components/analytics-consent.tsx#L85)). This excludes localhost and `test.sihleb.co.za`.
- No consent is preselected. GA is not rendered before consent; rejecting leaves the tag absent. Browser verification with storage cleared showed no GA resources before choice, after rejection, or after acceptance on localhost.
- The result CTA is recognized by the existing `whatsapp_click` handler. It passes only allowlisted page path, button location, CTA type and service category; it does not pass the scanned URL, score, message text, form values, names, email or phone.
- There is no manual `page_view` implementation in this code. The initial configured view and client navigation depend on the GA component/property configuration. The repository report says client-navigation page views rely on GA4 Enhanced Measurement's browser-history setting; that property setting cannot be confirmed here.
- The requested ID `G-6FX0L2L9GN` appears in documentation, not in the application source. The local `NEXT_PUBLIC_GA_ID` process variable was unset, no project `.env*` file was present, and the build passed without it. Therefore accepting consent locally did not enable GA, and **acceptance delivery, live event count, page views and GA4 DebugView/Tag Assistant remain unverified**. Production configuration was not inspected or changed.
- The test subdomain was not visited or modified.

## 8. Privacy and user-facing disclosures

### Accurate or present

- The page and FAQ describe the checks, say the assessment is automated and preliminary, and disclaim ranking/business guarantees. They say it does not replace a full technical, SEO, accessibility or legal audit.
- The URL is described as processed temporarily and not saved as an audit record; query and fragment removal is explained.
- A human consultation path exists through the results WhatsApp CTA and Contact page.
- The feature does not collect names, email addresses or phone numbers. No street-address field or address data was found in the feature, policies or structured data inspected. The shared page/footer does not render a public recipient email. A mailbox reference exists only in an unrelated, unimported future-contact helper; no such address is displayed by this feature.

### Material gaps or inconsistencies

1. The Privacy Policy says submitted website-check URLs are sent to Google PageSpeed Insights ([`components/marketing-pages.tsx`](../components/marketing-pages.tsx#L223)). This repository's scanner does not call Google or PageSpeed; it receives the URL at its own API and directly retrieves the public page. The policy's local-preview notice says it reproduces live-site policies and that several services are not connected locally, so the live arrangement cannot be determined within this audit. The disclosure must be reconciled with the actual new-site production design before release; do not assume either service is in use.
2. The checker says hosting-level request logs depend on hosting configuration, but does not specifically disclose that ordinary network/hosting layers may process source IP and other technical identifiers. The application does not read or store client IP for rate limiting; hosting logs and retention could not be verified.
3. The page does not explain the current aggregate rate limit or honeypot/abuse checks. It also does not explicitly say it performs no security vulnerability testing; the only security-adjacent check is HTTPS. It says “not a complete professional audit,” but the page title includes “SEO Audit.”
4. Query strings and fragments are removed, but URL paths remain in the results and WhatsApp draft. Visitors should avoid submitting URLs whose paths contain private tokens or identifiers.

No legal or service-provider claim was independently verified outside this repository. No Coolify, Cloudflare, external database, or production service was accessed.

## 9. Commands and actual results

| Command | Exit status | Result |
| --- | ---: | --- |
| `pnpm exec tsc --noEmit` | 0 | Passed |
| `pnpm lint` | 0 | Passed |
| `node --experimental-strip-types --test lib/website-audit.test.mjs` | 0 | Passed: 10/10 tests. Node emitted a non-fatal `MODULE_TYPELESS_PACKAGE_JSON` warning. |
| `pnpm build` | 0 | Passed; `/website-check` generated and `/api/website-audit` built as a Node route handler. |
| `git diff --check` | 0 | Passed on tracked files; the untracked audit report was checked separately for trailing whitespace. |
| Local boundary calculation | 0 | 80/79/50/49 mapped to Strong/Needs Attention/Needs Attention/Critical respectively. |

**Worktree status:** before the audit, `git status --short --branch` reported `## main...origin/main` with no changes. The final status is recorded after adding this requested report; build output is ignored. No existing worktree changes were overwritten.

## 10. Outstanding issues ranked by severity

1. **High — Print/PDF omits the report.** Parent section is `display:none` in print; verified in print media. Correct the print scope and retest the generated print layout before acceptance.
2. **High — Privacy Policy does not match the local scanner.** It states the submitted URL is sent to PageSpeed, while this implementation does not call PageSpeed. Owner/legal review must determine and publish the accurate production data flow.
3. **Medium-high — Reserved IPv6 destination accepted.** `3fff::1` is classified public. Add a regression-safe rejection for the documentation prefix and review the IPv6 special-purpose ranges before exposing the fetcher.
4. **Medium — Unavailable image check is summarized as passed and earns 7 points.** Align the status count and scoring treatment of `not_applicable`; also decide whether `not_assessed` points should affect the total.
5. **Medium — Results are not focused or announced after completion.** Focus remained on `BODY`; add an accessible completion announcement/focus behavior and retest with assistive technology.
6. **Medium — Privacy disclosure is incomplete for technical processing and abuse controls.** Confirm hosting log/IP handling and update disclosures without inventing practices.
7. **Conditional — GA4 is not configured or live-verified in this local environment.** Configure the documented ID only in the separately approved new-site environment and verify consent, events and navigation there. No claim of live collection is made.
8. **Low — URL paths are copied into WhatsApp drafts.** Query strings are removed, but path identifiers can remain; document or constrain this risk if relevant to accepted inputs.

## 11. Recommended next step

Do not approve Phase 1A as production-ready or start Phase 1B yet. Have the owner review this report and resolve the high-severity print and privacy issues, then fix and retest the reserved IPv6 gap and scoring semantics. Obtain privacy/legal approval of the data-flow disclosures and separate production approval for distributed abuse controls and egress filtering. Re-run the complete audit after approved corrections.
