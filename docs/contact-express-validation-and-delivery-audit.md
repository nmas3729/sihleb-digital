# Contact and Express Validation and Delivery Assurance Audit

**Audit date:** 2026-12-22
**Scope:** Read-only review of the local implementation and existing tests. No production environment, provider, or deployment configuration was inspected.

## Executive Summary

The active Contact and Managed Website Plans forms submit through Server Actions. The actions strictly adapt `FormData` into the shared `createContactPostHandler`; the retained `POST /api/contact` route calls that same handler. Both paths therefore share the same mode, validation, Origin, request-size, rate-limit, Turnstile and delivery rules. Email To and From are server-controlled; the validated visitor email is used as Reply-To. WhatsApp remains a separate link, not a submission fallback.

Server-side field validation remains authoritative. Contact phone and project details are optional; Managed Website Plans requires name, business, phone, email, plan, consent and a valid Turnstile token. Server validation returns safe field-keyed errors which the forms display and focus. The success dialog remains gated on exact `sent` results; mock, disabled and error results do not report success.

The success popup is correctly gated in both forms by HTTP success and exact response status `sent`. Test, disabled, Turnstile, rate-limit, delivery, and network failures do not open it. A Resend API acceptance is not proof of recipient-server delivery or inbox placement.

## Evidence and Limits

Reviewed the current local source in:

- `components/enquiry-form.tsx`
- `components/express-enquiry-form.tsx`
- `@marsidev/react-turnstile` widgets in both active form components
- `app/actions/forms.ts`
- `components/enquiry-success-dialog.tsx`
- `lib/enquiry-success.ts`
- `app/api/contact/route.ts`
- `lib/contact-handler.ts`
- `lib/contact-validation.ts`
- `lib/contact-security.ts`
- `lib/contact-delivery.ts`
- `lib/contact-env.ts`
- `lib/analytics.ts`
- `lib/contact-handler.test.mjs`
- `lib/contact-action.test.mjs`
- `lib/request-ip.test.mjs`
- `scripts/register-typescript-loader.mjs`
- `docs/phase-2-contact-backend.md`
- `package.json`

Findings below are implementation facts unless explicitly marked as a recommendation or unverified. No `.env` file, secret value, live provider, production endpoint, database, Coolify interface, or public deployment was inspected or contacted. Production environment values and actual mailbox outcomes remain unverified.

## Contact Form Field Audit

Browser constraints are in `components/enquiry-form.tsx`; authoritative parsing is in `lib/contact-validation.ts`. Server length checks use JavaScript string length after trimming. The server rejects non-string values and control characters; details may contain line breaks. HTML rendering escapes every submitted value.

| Field | Browser-side | Server-side | Included in email / observations |
|---|---|---|---|
| `name` | Required text input; no `minLength` or `maxLength`. | Required, trim-normalized, 1–100 characters after trim, control characters rejected. Whitespace-only is rejected. No stricter name-character policy. | Included as Name. HTML-escaped. |
| `business` | Optional text input; no length constraint. | Optional, trim-normalized, up to 120 characters, control characters rejected. | Included as Business; empty becomes `Not provided`. |
| `email` | Required `type="email"`; no `maxLength`. Browser checks basic email syntax. | Required, surrounding whitespace trimmed, up to 254 characters, regex-validated; embedded whitespace and control characters fail. | Included as Email and used as Reply-To after validation. Not copied into subject or other mail headers. |
| `phone` | Optional `type="tel"`; no `pattern`, digit count, or length constraint. | Optional; empty accepted. Non-empty values are limited to 40 characters and checked against `^[+()\d][+()\d .-]{5,39}$`. This checks allowed characters and a six-character minimum, not that the value contains digits or is a plausible telephone number. | Included as Phone; empty becomes `Not provided`. |
| `service` | Required select containing the current service options. | Required exact match to an allowlist; max 120 characters. | Included as Service. |
| `package` | Hidden value from an allowed query-derived package, or empty. | Optional exact match to empty or the four approved package names; max 120 characters. Arbitrary client values are rejected. | Included as Package; empty becomes `Not specified`. |
| `budget` | Optional select; blank option is allowed. | Optional exact match to the approved values, including blank; max 120 characters. | Included as Budget; blank becomes `Not specified`. |
| `details` | Optional textarea with `maxLength=2000`. | Optional, trimmed, up to 2,000 characters; line breaks allowed, other disallowed controls rejected. | Included as Project details; empty becomes `Not provided`. HTML-escaped before formatting. |
| `consent` | Required checkbox. | Must be the boolean `true`; missing, false, or another type is rejected. | Included as `Consent to contact: Yes`. |
| Turnstile token | Supplied by the security widget; submit handler blocks when no token exists. | Required string, trimmed, maximum 4,096 characters, then verified and single-use claimed. | Never included in the email. |
| `formType` | Fixed by the Contact component as `contact`. | Must be the recognized discriminant; allowed-key checks reject unrelated or client-controlled fields. | Selects Contact fields and Contact template. |

**Required versus optional:** Name, email, service, and email consent are required. Business, phone, package, budget, and project details are optional. The Contact form’s phone number is not required in the current UI or server parser.

## Current Managed Website Plans Form

The active form submits through `submitExpressEnquiry` with canonical form type and Turnstile action `managed-plan`. It currently sends these fields:

| Field | Browser/server contract | Email handling |
|---|---|---|
| `name` | Required; 2–100 characters after trim. | Included as Name. |
| `business` | Required; up to 120 characters. | Included as Business. |
| `phone` | Required; 7–15 digits, supported formatting, up to 40 characters. | Included as Phone. |
| `email` | Required; valid, trimmed, up to 254 characters. | Included as Email and used as Reply-To. |
| `plan` | Required exact managed-plan option. | Included as Selected plan. |
| `consent` | Required checkbox; server requires `true`. | Included as `Consent to contact: Yes`. |
| `cf-turnstile-response` | Required; canonical action is `managed-plan`; verified for success/hostname/action and claimed once. | Not included. |

The action adapter does not accept a client `formType`, payment/layout/readiness fields, duplicate keys, files, or other unexpected fields. The parser applies the same validation and approved-choice rules as the legacy route.

## Historical Express Form Field Audit (2026-12-22)

The following table records the prior one-off Express form contract and is not the active Managed Website Plans form.

Browser constraints are in `components/express-enquiry-form.tsx`; server rules are in `lib/contact-validation.ts`.

| Field | Browser-side | Server-side | Included in email / observations |
|---|---|---|---|
| `name` | Required text input; no length constraint. | Required, trimmed, 1–100 characters, control characters rejected. | Included as Name; HTML-escaped. |
| `business` | Required text input; no length constraint. | Required after trimming, up to 120 characters, control characters rejected. | Included as Business. |
| `phone` / WhatsApp number | Required `type="tel"`; no browser format pattern. | Required after trimming; same permissive 6–40 character phone pattern as Contact. Punctuation-only values can pass. | Included as Phone. |
| `email` | Required `type="email"`; no `maxLength`. | Required, trimmed, up to 254 characters, checked against the server regex. | Included as Email and used as Reply-To. |
| `payment` | Required select with two fixed options. | Required exact match to the server-side `expressPayments` allowlist; max 120 characters. Client-supplied arbitrary pricing/payment text is rejected. | Included as Payment option. |
| `layout` | Required select with three fixed options. | Required exact match to `expressLayouts`; max 120 characters. | Included as Layout choice. |
| `ready` | Required checkbox confirming supplied materials are ready. | Must be exactly boolean `true`. Missing or false is rejected. | Not included in email. |
| `consent` | Required checkbox. | Must be exactly boolean `true`. | Not included in email. |
| Turnstile token | Widget-generated; handler blocks submission without a token. | Required, bounded, verified, and claimed once. | Not included in email. |
| `formType` | Fixed by Express component as `express`. | Exact discriminant and Express-specific key allowlist. | Selects Express fields and template. |

The parser rejects unknown keys for both form types, including client attempts to set recipient, sender, mode, or verification flags. The `ready` key is accepted for Express but not for Contact.

## Browser and Server Validation Comparison

The browser provides immediate checks for required fields, text length bounds, email input type, selects and checkboxes. `type="tel"` is not treated as authoritative: the server requires 7–15 digits and validates supported formatting. The server independently checks all required fields, length bounds, allowed choices, consent and the canonical form type.

Server validation is authoritative and protects against requests that bypass the browser. `textField` trims surrounding whitespace, rejects empty required values and overlong values, and rejects control characters (with line breaks allowed only for project details). `choiceField` trims and requires an exact approved option. The action adapter rejects unknown/duplicate fields and converts to the shared parser contract. The legacy route enforces JSON content type and a streamed 32 KiB body limit; Next Server Actions are capped at 32 KiB and their serialized payload also passes the shared 32 KiB guard.

Email validation trims surrounding whitespace, permits internationalized domains through built-in ASCII conversion, rejects invalid local-part dot placement, and enforces the 254-character total limit. The validated visitor address is retained as Reply-To.

Contact phone remains optional; Managed Website Plans phone is required. Both reject punctuation-only input and require 7–15 digits within a 40-character field, while retaining valid entered formatting. Contact project details remain optional with a 2,000-character server limit.

Server field failures become `ContactValidationError` with a generic summary and safe field-keyed messages. Both the API and Server Action preserve the field errors; the forms associate them with controls and focus the first invalid field. The action result maintains the existing customer-facing validation and service error handling.

## Email Confirmation Recommendation

No email-confirmation field currently exists. A confirmation entry can reduce accidental typing mistakes, but it does not prove mailbox ownership and creates additional typing, especially on mobile.

**Recommendation:** Defer until the owner decides that lost replies from typing errors justify the extra friction. If adopted, use it on both Contact and Express because both use the entered email as Reply-To. Compare trimmed values case-insensitively for a practical match, while retaining the validated primary address as Reply-To. Show a clear inline mismatch message and focus the confirmation field. Do not describe this as verification.

A client-only comparison would not change the API contract but can be bypassed. For server-enforced matching, add a confirmation field to both requests and to each server allowlist, validate the match server-side, and do not include the confirmation value in the email. That is an additive API contract change and needs approval. An actual ownership check would require an out-of-scope verification workflow.

## Resend Delivery Path

`POST /api/contact` in `app/api/contact/route.ts` uses the Node.js runtime and delegates to `createContactPostHandler`.

Both active Server Actions adapt their bounded `FormData` to the same handler. It checks mode, Origin, body size, and all fields before the form-specific limiter; then verifies Turnstile hostname/action, claims the token once, and calls `deliverEnquiry`. Test mode uses in-process verification/token/rate-limit behavior and returns `mocked` without contacting Resend. Disabled, missing and unknown modes return unavailable without delivery. The legacy route retains its own explicit Origin validation and streamed 32 KiB JSON-body cap; Next Server Actions also have a configured 32 KiB cap.

`lib/contact-delivery.ts` imports the Resend SDK and is called through the server-side handler. `RESEND_API_KEY` is read by `lib/contact-env.ts`; it is not named with `NEXT_PUBLIC_` and is not imported by the client components. The request body cannot choose the delivery mode or addresses.

Address mapping is server-controlled:

- From: `config.resendFromEmail`, sourced from explicitly supplied `RESEND_FROM_EMAIL` and validated server-side. Live mode fails unavailable if it is missing or invalid; there is no fallback sender.
- To: `config.contactEmail`, sourced from `CONTACT_EMAIL` and validated server-side; it is not rendered into the form or returned in API errors.
- Reply-To: `enquiry.email`, after server-side email validation and trimming.

The mocked Resend tests check From, To, and Reply-To values. The Contact and Managed Website Plans identifiers/templates are selected from the canonical `enquiry.formType`; Contact includes service/package/budget/details, while Managed Website Plans includes the selected plan. Tests verify no type crossover and HTML escaping. Tests use mocked fetch only; no provider request is made.

Submitted values are escaped for HTML (`&`, `<`, `>`, quotes, apostrophes); line breaks in escaped values are rendered as `<br>`. Subject and heading text are fixed by form type and do not include user-controlled values, so user input cannot inject subject/header content. Address configuration rejects control characters and is validated before use. Plain-text content is not HTML-rendered; it includes submitted text as text.

Resend send calls have an 8-second `AbortSignal.timeout`. A provider error, missing email ID, or timeout is converted to `EnquiryDeliveryError`; the handler returns a safe `502` message. The error object and request body are not logged. Unexpected handler errors log only a fixed generic message, not submitted details or credentials.

**Meaning of success:** The application returns HTTP `200 { status: "sent" }` only after Resend’s send method returns without an error and with an email ID. This establishes that the Next.js handler processed the request and Resend accepted the send request. It does not establish that the recipient’s mail server accepted it, that it reached the inbox rather than spam/quarantine, or that the owner saw it.

## Delivery Events and Webhook Recommendation

The application has no Resend webhook endpoint or delivery-status persistence. The following are the expected operational meanings; event payload details and exact status semantics should be checked against Resend’s current documentation during an approved implementation:

| Event | What it can establish |
|---|---|
| `email.sent` | Resend reports that the email send operation progressed successfully. It is not proof of inbox placement. |
| `email.delivered` | The recipient-side mail server reported acceptance/delivery. It still does not prove inbox placement, visibility, or that a person read it. |
| `email.delivery_delayed` | Delivery is delayed; the provider may continue retrying. It merits monitoring but is not necessarily terminal. |
| `email.bounced` | The recipient-side system rejected the message; often a terminal address/domain problem. |
| `email.failed` | The provider reports a send/delivery failure. Inspect the event’s safe failure category rather than exposing raw provider data to visitors. |

**Recommendation:** Consider a webhook in a later approved phase if the owner needs delivery-delay/bounce alerts or per-enquiry operational status. Keep it separate from synchronous form delivery: the form should continue to report immediate Resend acceptance, while the webhook updates monitoring asynchronously.

A future endpoint should verify the provider signature over the raw request body before trusting any event. It should use provider event IDs for idempotency, since webhook deliveries may be retried. Safe structured records/logs should contain only the event ID, Resend email ID, event type, timestamp, and a minimal safe outcome; do not log full payloads, recipient addresses, enquiry bodies, signatures, or secrets. Invalid signatures should be rejected and logged without payload contents.

PostgreSQL is not currently necessary merely to know whether a webhook was received. Structured hosting logs plus alerts may be sufficient for basic operations, with duplicate events treated idempotently if they have no side effects. Durable per-email status, cross-instance deduplication, historical reporting, or a staff dashboard would justify a small persistent event store; use an existing approved store only after establishing that need. Do not add a database just for speculative monitoring.

## Success Popup Correctness

`lib/enquiry-success.ts` returns true only for `responseOk && responseStatus === 'sent'`. Both Server Action callers use this helper and open the shared `EnquirySuccessDialog` only for that result. The action returns `mocked` in test mode, and errors retain structured codes/statuses; none can open the success popup. The retained API route returns HTTP 202 with `status: "mocked"` for test mode and HTTP 200 only after live Resend accepts delivery.

The genuine success branch also tracks `generate_lead`, resets the form, and then opens the dialog. Turnstile reset remains in `finally`, so it occurs after success and failure. The red/blue email identity is unrelated to the response status and does not affect the popup gate.

`components/enquiry-success-dialog.tsx` uses Base UI Dialog with explicit `role="dialog"` and `aria-modal="true"`, a title and description, a labeled X button and a Close button. Base UI modal behavior supplies focus trapping, background interaction blocking, Escape handling, backdrop dismissal, and focus management; each form passes its Send button as the return-focus target. A `role="status"` / `aria-live="polite"` message also announces the form outcome. Existing tests unit-test the shared success predicate but do not mount the React dialog or exercise its controls.

## EMAIL_MODE and Production Safety

`getEmailMode()` accepts only exact `test` and `live`; explicit `disabled`, missing, empty and unknown values resolve to `disabled`. The shared handler returns unavailable before rate limiting, verification or delivery in disabled mode. Test mode uses in-process rate-limit/token mocks and `deliverEnquiry` returns `mocked` without Resend. Live mode requires complete validated configuration, including an explicitly supplied `RESEND_FROM_EMAIL`, then runs rate limiting, Turnstile verification, single-use claim, and Resend delivery. Both Server Actions and the retained API route use this contract.

The client sends `formType` and enquiry fields, not `EMAIL_MODE`. The parser rejects unexpected keys, so a browser cannot choose `live`, bypass checks, or override `from`/`to`. `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is intentionally public; secret Turnstile and Resend values are server-only. Source support for live mode does not verify production configuration. The actual configured mode, allowed origins, private recipient, From identity, secret values, and provider account status remain unverified by this local audit.

## Turnstile, Origin, Rate Limit, and Reliability

- **Origin:** The handler requires an exact `Origin` match against server-configured origins. If not configured, `getAllowedOrigins()` falls back to the origin from `NEXT_PUBLIC_SITE_URL`, `SITE_URL`, or the canonical site URL. Missing/mismatched origins are rejected with `403`.
- **Server Action CSRF:** Next.js 16.5.3 compares Origin with Host / `X-Forwarded-Host`; the documented check is skipped when Origin is absent. The action forwards the request Origin to the shared handler, which requires it and rejects missing or non-allowlisted values. No broad `allowedOrigins` entries are configured.
- **Turnstile:** Live verification posts to Siteverify with a 5-second abort timeout, then checks success, hostname against allowed origins, and canonical action `contact` or `managed-plan`. The token is SHA-256 hashed and claimed once with Redis `SET NX` and a 10-minute TTL. Test mode mocks verification and claims in process. Missing, invalid, expired, wrong-host, wrong-action, and reused tokens fail closed.
- **Turnstile outage UX:** A Siteverify network error or non-2xx response currently becomes `{ success: false }`, then `403 turnstile_failed`. The form tells visitors the challenge could not be verified and asks them to complete it again. This fails closed, but a provider outage is presented like an invalid challenge rather than temporary service unavailability.
- **Rate limits:** Contact: 5 requests per hour; Managed Website Plans: 3 per hour. Live mode uses separate Upstash sliding windows (`rl:contact`, `rl:express`); test mode uses in-process memory. Invalid fields are rejected before limits/provider verification. No enquiry body is stored in Redis. A surfaced Redis error fails closed as unavailable.
- **Unknown IPs and proxy trust:** No forwarded header is trusted by default. Only with exact `TRUST_CLOUDFLARE_PROXY=true` does the implementation use a valid single `CF-Connecting-IP`; it never uses `X-Forwarded-For` or `X-Real-IP`. Missing/malformed/untrusted values map to the shared `unknown` identity. The local source does not establish whether production is actually behind Cloudflare.
- **Rate-limit timeout detail:** The code sets the Upstash Ratelimit `timeout` to `0`. The installed SDK defines a positive timeout as a fail-open success response after the limit; zero disables that behavior, consistent with fail-closed intent. However, the application does not set an explicit abort signal/deadline for the Redis request. The installed Redis client retries network failures by default and can therefore delay a request before surfacing a failure. The Phase 2 document’s wording that requests fail when Redis “times out” is stronger than the source-level guarantee of a bounded timeout. A future correction should add and test a bounded transport timeout that rejects as unavailable, without enabling the SDK’s fail-open timeout response.
- **Duplicate submissions:** Both forms use a synchronous `submittingRef` guard and disable the button while submitting. Turnstile tokens are single-use server-side in live mode.
- **Request body:** The legacy route accepts JSON only and enforces 32 KiB from declared length and while streaming. Next Server Actions have `experimental.serverActions.bodySizeLimit: '32kb'`; the action adapter's JSON is also guarded at 32 KiB by the shared handler.
- **WhatsApp:** It remains a separate anchor with separate click tracking. No submit error branch opens or redirects to WhatsApp.

## Customer-Facing Error Handling

Browser-native `required` and email checks can identify missing/invalid browser input. Missing Turnstile token and widget-load errors produce visible status copy. API-level `invalid_request` errors produce generic “check the enquiry details” copy, without a field highlight. Turnstile `403` errors prompt a retry; `429` explains that the visitor should wait; `503` explains temporary unavailability and offers the separate WhatsApp option; `502` and other API failures ask the visitor to try later; network/JSON errors are described as a connection problem.

No failure branch automatically opens WhatsApp. The visitor can choose its separate link. No provider details, stack trace, recipient address, or secret is returned in API error JSON.

## Existing Test Coverage

`pnpm test:contact` runs the Node test suite through the installed TypeScript compiler using `scripts/register-typescript-loader.mjs`; it does not download a runner. The tests use injected handler dependencies and mocked `globalThis.fetch`, and do not call live Resend, Cloudflare, or Upstash. Coverage includes:

- Valid Contact and Express requests reach mocked delivery and return `202 mocked`.
- Invalid email, empty email, and client-controlled/unknown keys are rejected.
- Non-JSON, oversized bodies, and disallowed origins are rejected.
- Turnstile failure, wrong hostname/action, reused tokens, rate limit, and Redis-limiter failure are covered.
- Disabled mode is checked; missing and unknown `EMAIL_MODE` values default to disabled.
- Test-mode delivery does not call fetch/Resend.
- Mocked Resend requests verify server-controlled From/To, per-form Reply-To, Contact/Managed Website Plans content distinction, subject/HTML identifiers, escaped content, and no template crossover.
- Resend rejection and an aborted/timeout-style mocked fetch reject delivery.
- The success predicate is tested for exact `sent` and representative mocked/error conditions.
- `lib/contact-action.test.mjs` directly invokes both exported Server Actions and covers disabled, test, live, missing/unknown modes, missing sender, invalid/oversized data, Origin, missing token, incorrect action/hostname, replay, rate-limit rejection/failure, successful delivery, escaping and response codes.
- `lib/request-ip.test.mjs` verifies default-untrusted proxy headers, explicit Cloudflare opt-in, malformed/empty/multi-value headers and the shared null/`unknown` identity.

## Missing or Incomplete Test Coverage

The automated suite does not mount the React forms or success dialog in a browser/component test. It does not verify the live production proxy topology, actual provider credentials, mailbox delivery, or inbox placement; these require separate owner approval and operational verification. No real enquiry was sent for this local change.

The loader command is `pnpm test:contact`. The test suite's direct live-mode cases stub Resend fetch and inject rate-limit and Turnstile dependencies; they do not exercise production services.

## Prioritized Recommendations

1. **Operational follow-up — Confirm the actual proxy topology before setting `TRUST_CLOUDFLARE_PROXY=true`.** Do not infer this from local source.
2. **Operational follow-up — Configure an explicitly approved `RESEND_FROM_EMAIL` in the Coolify dashboard before enabling live delivery.** No sender address is selected or assumed in this repository.
3. **Optional future work — Add bounded Upstash transport deadlines and browser-level form/dialog tests if separately approved.** Preserve fail-closed limiter behavior.
4. **Later phase — Delivery event webhook.** Implement only if operational monitoring/alerts are needed. Verify signatures, deduplicate event IDs, log minimal metadata, and keep webhook processing independent of normal form delivery.

## Owner Decisions and Unverified External Configuration

No production configuration decision was inferred from this local source change. The owner must separately confirm the deployed proxy topology before enabling Cloudflare IP trust and set an explicitly approved live sender in Coolify. Optional future decisions include a bounded Upstash transport deadline and delivery-event monitoring.

Not established by this audit: production `EMAIL_MODE`; whether required Resend/Turnstile/Upstash values are present and valid; production origin/proxy configuration; actual Resend account/domain status; email event/webhook configuration; mail-server acceptance; inbox placement; spam filtering; or whether the owner sees messages. These require approved operational checks and must not be inferred from local source or test success.

## Historical Phase 2.1 Implementation Outcome (2026-12-22)

The Phase 2.1 validation hardening was implemented locally after the audit findings were approved:

- Names now require at least 2 characters after trimming, reject control characters, and are limited to 100 characters. Existing business-name and message limits remain enforced server-side.
- Email validation now checks one `@`, local-part syntax and length, dot placement, domain-label syntax and lengths, total address length, and IDN domains via built-in ASCII conversion. It trims outer whitespace and performs no DNS lookup or mailbox-ownership check.
- Contact phone remains optional; Express WhatsApp number remains required. Supplied numbers must contain 7–15 digits, use supported `+`, spaces, hyphens and balanced digit-containing brackets, and stay within the existing 40-character bound. Only outer whitespace is trimmed; the visitor’s entered number formatting is retained and no country code is added.
- Contact project details remain optional, consistent with the existing form requirement. Missing and whitespace-only details normalize to an empty value.
- Server validation now returns HTTP 400 with `error.code: "validation_error"`, a generic message, and safe field-keyed messages. Both forms associate messages with controls, mark invalid fields accessibly, focus the first invalid field, clear a field error when that control changes, and preserve entered values after failure.
- Automated tests now cover Contact and Express required fields, email syntax and limits, telephone formats and limits, approved Express choices, readiness and consent, optional Contact fields, field-error responses, client routing overrides, existing email escaping/templates, Resend failure handling, and the unchanged success predicate.

This earlier phase predates the Server Action adapter and current Managed Website Plans form. The current action/API relationship, canonical `contact` and `managed-plan` actions, mode handling, explicit sender requirement, proxy trust, request-size caps, and current test command are documented in the current sections above and in `docs/phase-2-contact-backend.md`. Actual production settings and mail delivery outcomes remain unverified.
