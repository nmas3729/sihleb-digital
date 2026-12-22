# GA4 Implementation Report

**Date:** 22 December 2026  
**Scope:** Local repository implementation and verification only

## Files changed

- `package.json`, `pnpm-lock.yaml` — add `@next/third-parties` 16.5.3, compatible with the installed Next.js 16.5.3.
- `app/layout.tsx` — mount the site-wide consent and analytics component.
- `app/globals.css` — style the accessible consent panel and persistent settings control.
- `app/page.tsx` — instrument the homepage link to pricing.
- `components/analytics-consent.tsx` — implement consent UI, preference persistence, GA loading gate, and one delegated click listener.
- `components/enquiry-form.tsx`, `components/express-enquiry-form.tsx` — instrument form starts and validated WhatsApp-draft handoffs without sending form data to analytics.
- `components/floating-whatsapp.tsx`, `components/site-footer.tsx`, `components/marketing-pages.tsx` — annotate direct WhatsApp links and pricing/service CTAs; update the Cookie Policy.
- `components/site-header.tsx` — remove an unused legacy conversion marker; there is no WhatsApp link in the header.
- `lib/analytics.ts` — centralize GA configuration, consent checks, event names and allowlisted event parameters.

No DNS, canonical URL, deployment, infrastructure, or old-site files were changed. The existing canonical site URL remains `https://sihleb.co.za`.

## GA4 integration

- Uses the supported App Router `GoogleAnalytics` component from `@next/third-parties/google`.
- The sole measurement-ID source is `NEXT_PUBLIC_GA_ID`; set it to `G-6FX0L2L9GN` in the new website's production environment. An unset or blank value safely disables GA4.
- GA4 can load only when consent is `accepted`, an ID is present, and the current origin is HTTPS on the exact hostname `sihleb.co.za`. It will not load on `test.sihleb.co.za`, localhost, or other hostnames.
- The GA component sends the initial page view. Client-side page views rely on GA4 Enhanced Measurement's browser-history page-change tracking. The app does not also send manual `page_view` events, avoiding a second route-change handler.
- The property-level browser-history setting cannot be inspected or changed from this local repository.

## Consent behaviour

- No preference is preselected. Before an explicit choice, the GA component and GA scripts are absent; this blocks collection rather than sending denied-consent pings.
- “Accept analytics” and “Reject analytics” store only `accepted` or `rejected` under `sihleb-analytics-consent-v1` in local storage, mirrored in session storage. No personal information is stored in this preference.
- The “Cookie settings” control reopens the choice. Rejection leaves essential site functionality available.
- If a visitor changes from accepted to rejected on the production host, the app updates Google Consent Mode's `analytics_storage` to denied and reloads so the loaded tag and its route listeners are removed. A fresh page load with rejection does not load GA at all.
- GA4 may store its measurement cookies after acceptance. Rejecting does not promise to delete cookies already present in the visitor's browser.

## Events and triggers

All custom events pass through `lib/analytics.ts`, require accepted consent and the production-host/measurement-ID checks, and use `page_path` from `location.pathname` (no query string).

| Event | Trigger |
| --- | --- |
| `whatsapp_click` | A user clicks a direct `wa.me` anchor, or submits a valid Contact/Express form that opens a WhatsApp draft. One delegated capture listener handles direct links once; form handoffs are handled in their submit handlers. |
| `contact_form_start` | First focus on a Contact form input, select, or textarea. |
| `contact_enquiry_draft` | A valid Contact form is used to prepare a WhatsApp draft. This accurately records the interaction, not delivery or receipt. |
| `express_enquiry` | A valid Express form is used to prepare a WhatsApp draft. |
| `pricing_cta_click` | Homepage link to pricing or a pricing-package enquiry CTA. |
| `service_cta_click` | A “Discuss this service” CTA on the Services page. |
| `page_view` | GA4's initial configuration and, for client navigation, GA4 Enhanced Measurement's browser-history tracking. No manual page-view event is added. |

`generate_lead` is intentionally **not** emitted. The forms only prepare drafts, and the browser cannot confirm that the visitor opened WhatsApp, reviewed the draft, or sent it.

Event parameters are restricted to page path, CTA/button location, form type, broad service category, and one of the known package names. The app does not pass customer names, email addresses, telephone numbers, form values, budget, WhatsApp message text, uploaded filenames, or the WhatsApp destination URL to custom GA events. Direct WhatsApp-link clicks stop propagation after the custom event so GA's automatic outbound-link handler does not collect the link URL or its prefilled message.

## WhatsApp CTA inventory

| Location found | Implementation / coverage | Local verification |
| --- | --- | --- |
| Floating WhatsApp button (site-wide) | Instrumented as `whatsapp_click`, `button_location=floating`, `cta_type=floating_button`. | Visible on desktop and mobile; `wa.me` target and prefilled-text parameter checked. |
| Footer “Chat on WhatsApp” link (site-wide) | Instrumented as `whatsapp_click`, `button_location=footer`. | Present on desktop and mobile; target and prefilled-text parameter checked. |
| Contact page “Chat on WhatsApp” link | Instrumented as `whatsapp_click`, `button_location=contact`. | Present on desktop and mobile; target and prefilled-text parameter checked. |
| Contact form submission | Valid submit emits `contact_enquiry_draft` and `whatsapp_click` with only safe service/package identifiers, then retains the existing WhatsApp draft behaviour. | Validation, draft target/prefill, and form reset checked on desktop and mobile with `window.open` stubbed. No message was sent. |
| Express form submission | Valid submit emits `express_enquiry` and `whatsapp_click`, then retains the existing WhatsApp draft behaviour. | Validation, draft target/prefill, and form reset checked on desktop and mobile with `window.open` stubbed. No message was sent. |
| Header | No direct WhatsApp link or button exists. | Confirmed by source and route inspection. |
| Homepage-specific, Services-specific, Pricing-specific direct WhatsApp links | None found. The homepage's floating/footer links remain available; Services and Pricing CTAs navigate to Contact instead. | Source and desktop/mobile route inventory checked. The Services page has six instrumented service CTAs; Pricing has four instrumented package CTAs. |

The direct-link inventory was inspected at 1440×900 and 390×844 on `/`, `/services`, `/pricing`, `/contact`, and `/express`. Direct outbound WhatsApp messages were not sent.

## Verification results

| Check | Result |
| --- | --- |
| `pnpm exec tsc --noEmit` | Passed. |
| `pnpm lint` | Passed. |
| `git diff --check` | Passed. |
| `pnpm build` with `NEXT_PUBLIC_GA_ID` unset | Passed; confirms the no-ID configuration does not break the production build. |
| Local browser consent check | Passed: initial banner, rejection, persisted preference after reload, reopening settings, accepting, and changing accepted back to rejected were verified. |
| Local browser GA script check | No GA script was present on localhost, including after acceptance. This is expected due to the production-host gate; the configured measurement ID does not send local traffic. |
| Desktop/mobile form check | Both forms failed native validation when empty and prepared the expected WhatsApp draft after valid synthetic input; no form contents were inspected by analytics. |
| Event utility check | Passed with a local `sendGAEvent` stub: no events before consent or after rejection; event names and allowlisted fields checked; query strings excluded from page paths; `test.sihleb.co.za` blocked; missing ID disabled GA. |
| Duplicate scripts / page-view handlers | One root-level conditional GA component; no manual page-view handler or duplicate GA integration found. |

The local browser environment cannot confirm real requests to the live GA4 property, DebugView/Tag Assistant results, initial page-view delivery, or browser-history page-view delivery on `sihleb.co.za`. Those require owner review on the production hostname and access to the GA4 property. The test subdomain was not accessed or modified.

## Production activation in Coolify (owner action required)

1. In the **new SihleB Digital Studio website service only**, configure `NEXT_PUBLIC_GA_ID=G-6FX0L2L9GN`, then rebuild/redeploy through the owner's approved process.
2. Confirm the new service is served on HTTPS at exactly `sihleb.co.za`; the tracking guard intentionally excludes `test.sihleb.co.za` and other hostnames.
3. In the GA4 web stream's Enhanced Measurement settings, confirm “Page changes based on browser history events” is enabled. Do not add a second manual page-view tag or route listener.
4. After deployment, test consent acceptance/rejection, client-side navigation, and each event with browser network inspection and Google Tag Assistant/DebugView. Confirm rejected visits generate no GA requests and that no automatic outbound-click event includes a WhatsApp URL.

No production environment variables were configured, and no deployment or live-property verification was performed as part of this task.
