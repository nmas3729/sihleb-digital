# SihleB Digital Studio — Phase 1A Correction Report

**Date:** 22 December 2026
**Scope:** Local repository corrections only
**Recommendation:** **READY FOR INDEPENDENT RE-AUDIT** — not production approval

This report supersedes the earlier draft of this correction report, which contained unverified PDF claims and an inaccurate scoring denominator. The prior final audit remains unchanged at [website-check-phase-1a-final-audit.md](./website-check-phase-1a-final-audit.md).

## 1. Findings and corrections

### Print/PDF results

In [app/globals.css](../app/globals.css), the Website Check tool section is no longer hidden in print. Print rules keep the result tree visible, hide navigation, footer, cookie controls, form, progress, errors and conversion actions, and show closed finding details. The report uses black text on white backgrounds, wraps long URLs, and avoids page breaks inside the score overview, each finding and each priority.

Browser print-media emulation after a successful scan showed the results, score overview, all four categories and priorities visible. The form, report buttons, site header/footer and cookie banner were hidden. The example report showed its checked URL and audit date.

**PDF limitation:** The shared browser’s `page.pdf()` failed because its browser protocol does not provide `Page.printToPDF`. No local Chromium, `wkhtmltopdf`, `weasyprint` or `geckodriver` was available. Firefox is installed, but no local print automation was configured. A PDF file was therefore **not generated or independently inspected**; actual printer pagination remains for the independent re-audit.

### IPv6 destination validation

[lib/website-audit.ts](../lib/website-audit.ts) now rejects `3fff::/20` in addition to the existing exclusions. IPv6 must be within `2000::/3` and outside excluded special-purpose ranges. All DNS answers are still checked before connection; one disallowed answer rejects the destination. Redirect destinations are normalized and checked again before another request. Connection pinning and original-host TLS validation are unchanged.

Tests cover unspecified, loopback, link-local, unique-local, multicast, IPv4-mapped addresses, `2001:2::/` benchmarking, `2001:db8::/32`, `2002::/16` transition, `3fff::/20`, and a legitimate public IPv6 address. Mixed public/private IPv4 answers and mixed public/reserved IPv6 answers both reject before a request. Redirects to loopback IPv4 and reserved IPv6 are rejected before a second request. Local API requests for `127.0.0.1`, `::1`, `fc00::1` and `3fff::1` returned 422.

**Classification limitation:** This is a static classifier, not a live routing-table check. It accepts global-unicast `2000::/3` except `2001::/23`, `2001:db8::/32`, `2002::/16` and `3fff::/20`; IPv6 outside `2000::/3` is rejected. New IANA special-purpose assignments or changes to routability require updating and retesting this list. Network egress filtering remains a separate production requirement.

### Not-applicable and unavailable scoring

[lib/website-audit.ts](../lib/website-audit.ts) now calculates category maximums from applicable checks only. A passed check earns its full weight, a failed check earns zero while remaining in the denominator, and `not_applicable` and `not_assessed` checks earn zero and are excluded from the denominator. The overall score is `round(total earned points / total applicable points × 100)`. The existing check weights and category weights are unchanged.

When no checks are applicable, the score and grade are `null`; the UI displays “No score available” / “Not scored”. A category with no applicable checks displays “No applicable checks” and no progress bar. The UI separately counts passed, failed, not-applicable and not-assessed checks.

Worked examples:

| Case | Earned / available | Score and grade |
| --- | ---: | --- |
| All checks applicable and passing | 100 / 100 | 100, Strong |
| No informative images; image check is not applicable | 93 / 93 | 100, Strong |
| One 7-point check fails | 93 / 100 | 93, Strong |
| Hero is not assessed, no informative images, H1 fails | 82 / 88 | 93, Strong |
| No checks applicable | 0 / 0 | No score; no grade |

Automated tests cover all-applicable, one and several unavailable checks, a category with no applicable checks, zero applicable checks, score reconciliation, and grade boundaries (80/79/50/49). A local browser scan of `example.com` displayed 25/25, 0/30, 0/25 and 0/8; the overall 28 is `round(25/88 × 100)`.

### Privacy Policy

[components/marketing-pages.tsx](../components/marketing-pages.tsx) no longer says Website Check URLs are sent to Google PageSpeed. It now describes the current scanner: query and fragment removal, bounded HTTP(S) GET requests, redirect revalidation, three-redirect limit, 10-second timeout, 2 MiB response limit, no JavaScript execution or asset downloads, no persistent application audit record, and no URL/result in GA events.

The disclosure also describes process-local limits (30 requests per hour and two concurrent requests per process), that these reset on restart and are not shared across instances, and that hosting/network providers may process IP and technical request information under configuration and retention practices not established by this application. It explains that the WhatsApp draft contains the final audited URL and score when available, and that the visitor chooses whether to send it.

**Owner review remains necessary:** Actual hosting/network log handling and retention cannot be established from this repository. Review this disclosure against the separately approved hosting configuration and live service-provider arrangements before production. No retention period or external Website Check service was invented.

### Results accessibility

[components/website-check-client.tsx](../components/website-check-client.tsx) moves focus to the results heading after a successful scan, then scrolls results into view. A concise polite, atomic `role="status"` announcement reports completion and the score (or that no score was available); it does not announce every finding. The results section remains labelled by its heading.

In the browser, focus moved to `h2#website-check-results-title`; its visible outline was 3px, and Tab moved to the first finding summary. The status region appeared with the expected message. This verifies browser semantics and keyboard focus, but not testing with a live screen reader. Invalid URL validation remained functional and did not send an API request. “Try again” cleared the error and focused the URL field; reset cleared the URL, authorization checkbox and results, then focused the URL field.

## 2. Files changed

| File | Reason |
| --- | --- |
| [app/globals.css](../app/globals.css) | Keep the report visible and legible in print; hide unrelated controls; preserve score/finding/priority blocks. |
| [components/website-check-client.tsx](../components/website-check-client.tsx) | Focus and announce results; render dynamic applicable totals and a truthful no-score state; include the audit date. |
| [components/marketing-pages.tsx](../components/marketing-pages.tsx) | Correct the Website Check-specific Privacy Policy disclosure. |
| [lib/website-audit.ts](../lib/website-audit.ts) | Exclude special IPv6 documentation range and calculate normalized applicable-point scores. |
| [lib/website-audit-types.ts](../lib/website-audit-types.ts) | Represent audit date and nullable score/grade; validate the response shape. |
| [lib/website-audit.test.mjs](../lib/website-audit.test.mjs) | Add IPv6, mixed-DNS, redirect and scoring regression cases. |
| [docs/website-check-phase-1a-correction-report.md](./website-check-phase-1a-correction-report.md) | Record verified implementation and test results. |

The existing final audit report was not edited. No unrelated analytics, SEO, design-system, pricing or portfolio changes were made.

## 3. Print, layout and WhatsApp regression

The successful local production scan used only `https://example.com`. It returned score 28 and audit date 22 December 2026. Its print-media layout exposed the full results, four category cards, three priorities, URL and date; navigation, footer, banner, form and buttons were hidden. Closed finding explanations and recommendations are set to display in print. PDF pagination itself could not be verified, as noted above.

At 375px, document/body widths were 360px with a 375px viewport and no horizontal overflow; the results WhatsApp CTA remained visible. At 1440px, widths were 1425px with no overflow. Desktop and mobile content/layout remained intact.

The WhatsApp link was inspected but not clicked or sent. It remained:

```text
https://wa.me/27714664935?text=<percent-encoded-message>
```

The decoded example message identifies `https://example.com/` and score `28/100`; it contains no personal data. The audited URL’s query and fragment were removed. The results link has no local click handler; one delegated consent-root handler tracks its click and stops further propagation. Its event parameters are allowlisted and omit the scanned URL and score. A local GA event was not emitted or live-verified because the local host does not load GA; no duplicate handler exists on this CTA in source.

## 4. Commands and results

| Command | Exit status | Result |
| --- | ---: | --- |
| `pnpm exec tsc --noEmit` | 0 | Passed |
| `pnpm lint` | 0 | Passed |
| `node --experimental-strip-types --test lib/website-audit.test.mjs` | 0 | 12/12 tests passed; Node printed a non-fatal module-type warning. |
| `pnpm build` | 0 | Passed; `/website-check` and the Node API route built. |
| `git diff --check` | 0 | Passed for tracked changes; this untracked report was checked separately for trailing whitespace. |

## 5. Remaining limitations and recommendation

- PDF file generation/pagination and hands-on screen-reader testing remain unverified locally.
- Static IP classification is not a substitute for production egress restrictions; the process-local limiter is not per-visitor or distributed.
- Hosting/network log processing and retention need owner/provider confirmation.
- GA4 delivery was not enabled or tested against the live property. The measurement ID and analytics architecture were not changed.
- The final audited URL path may appear in the visitor-controlled WhatsApp draft; query and fragment are stripped. Visitors should avoid paths containing private identifiers.

**Recommendation: READY FOR INDEPENDENT RE-AUDIT.** The five audited findings have targeted corrections and regression tests. This recommendation does not authorize production configuration, deployment or Phase 1B. Obtain the independent re-audit and owner/privacy review before considering production activation.
