# Contact and Express Validation and Delivery Assurance Audit

**Audit date:** 2026-12-22
**Scope:** Read-only review of the local implementation and existing tests. No production environment, provider, or deployment configuration was inspected.

## Executive Summary

The Contact and Express forms both submit to `POST /api/contact`. The server validates their distinct field sets, requires consent, requires readiness for Express, checks origin, applies rate limits, verifies and claims Turnstile tokens, and only then invokes delivery. Email recipients and sender are server-controlled; visitor email is used as Reply-To. The Resend module is server-side and does not expose the API key to the browser. WhatsApp is a separate link, not a submission fallback.

The main validation weakness is telephone validation: the current pattern permits strings made solely from punctuation and does not require a plausible number of digits. Email addresses are trimmed, length-limited, and checked by a server regex, but the regex accepts some malformed dot placements in the local part. Server validation errors are returned as a generic message, so they do not identify or highlight a field. Contact phone and project details are optional by design in the current form; do not make either required without an owner decision.

The success popup is correctly gated in both forms by HTTP success and exact response status `sent`. Test, disabled, Turnstile, rate-limit, delivery, and network failures do not open it. A Resend API acceptance is not proof of recipient-server delivery or inbox placement.

## Evidence and Limits

Reviewed the current local source in:

- `components/enquiry-form.tsx`
- `components/express-enquiry-form.tsx`
- `components/turnstile-widget.tsx`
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
| `consent` | Required checkbox. | Must be the boolean `true`; missing, false, or another type is rejected. | Not included in the email body. |
| Turnstile token | Supplied by the security widget; submit handler blocks when no token exists. | Required string, trimmed, maximum 4,096 characters, then verified and single-use claimed. | Never included in the email. |
| `formType` | Fixed by the Contact component as `contact`. | Must be the recognized discriminant; allowed-key checks reject unrelated or client-controlled fields. | Selects Contact fields and Contact template. |

**Required versus optional:** Name, email, service, and email consent are required. Business, phone, package, budget, and project details are optional. The Contact form’s phone number is not required in the current UI or server parser.

## Express Form Field Audit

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

The browser provides useful immediate checks for required fields, email input type, selects, and checkbox requirements. It does not impose text length limits for most fields, and `type="tel"` does not validate telephone structure. These are backed by server checks for the important required fields, length bounds, choice allowlists, consent, and Express readiness.

Server validation is authoritative and protects against requests that bypass the browser. `textField` trims surrounding whitespace, rejects empty required values and overlong values, and rejects control characters (with line breaks allowed only for the project details field). `choiceField` trims and then requires an exact approved option. The request parser rejects unknown keys and the handler enforces JSON content type and a 32 KiB body limit.

The current `emailPattern` requires a domain with a two-to-63-character alphabetic TLD and limits total email length to 254. It blocks whitespace and control characters, but its local-part character class permits leading, trailing, and repeated dots (for example `.name@example.com`, `name.@example.com`, and `na..me@example.com`). Those malformed dot placements should be rejected in a future validation correction. Surrounding whitespace is normalized by trimming; the address is not lowercased, which preserves the visitor’s supplied address for Reply-To.

The phone expression allows `++++++` and other punctuation-only strings because it does not require digits. It also does not constrain digit count or establish that a country code is present. For Contact, the field is optional; for Express, it is required but its format check remains too weak. Do not silently change the Contact requirement. The owner should first decide what phone formats and digit bounds are acceptable; a future server validator should require a sensible count of digits and preserve valid international formatting.

All field-level server validation failures become a `ContactValidationError` with a generic message. The API returns a generic `invalid_request` response and the client shows “Please check the enquiry details and try again.” It does not return a safe field identifier, focus the offending field, or highlight it. Native browser validation can identify browser-side missing/invalid input, but server-only errors such as a too-long value or invalid select value are not field-specific.

## Email Confirmation Recommendation

No email-confirmation field currently exists. A confirmation entry can reduce accidental typing mistakes, but it does not prove mailbox ownership and creates additional typing, especially on mobile.

**Recommendation:** Defer until the owner decides that lost replies from typing errors justify the extra friction. If adopted, use it on both Contact and Express because both use the entered email as Reply-To. Compare trimmed values case-insensitively for a practical match, while retaining the validated primary address as Reply-To. Show a clear inline mismatch message and focus the confirmation field. Do not describe this as verification.

A client-only comparison would not change the API contract but can be bypassed. For server-enforced matching, add a confirmation field to both requests and to each server allowlist, validate the match server-side, and do not include the confirmation value in the email. That is an additive API contract change and needs approval. An actual ownership check would require an out-of-scope verification workflow.

## Resend Delivery Path

`POST /api/contact` in `app/api/contact/route.ts` uses the Node.js runtime and delegates to `createContactPostHandler`.

The handler checks mode, origin, JSON/body size, and form parsing; gets live configuration only for live mode; takes the form-specific rate limit; verifies Turnstile hostname and action; claims the token once; then calls `deliverEnquiry`. Test mode returns `mocked` without calling Resend. Disabled mode returns `503` before body parsing or service calls.

`lib/contact-delivery.ts` imports the Resend SDK and is called through the server-side handler. `RESEND_API_KEY` is read by `lib/contact-env.ts`; it is not named with `NEXT_PUBLIC_` and is not imported by the client components. The request body cannot choose the delivery mode or addresses.

Address mapping is server-controlled:

- From: `config.resendFromEmail`, sourced from `RESEND_FROM_EMAIL` and validated server-side.
- To: `config.contactEmail`, sourced from `CONTACT_EMAIL` and validated server-side; it is not rendered into the form or returned in API errors.
- Reply-To: `enquiry.email`, after server-side email validation and trimming.

The mocked Resend test checks From, To, and distinct Reply-To values for both forms. The red Contact and blue Express identifiers are selected from `enquiry.formType`; the subject includes an explicit bracketed text identifier as well as an emoji, plain text begins with the same identifier, and HTML includes the corresponding badge and accent. Contact contains service/package/budget/details; Express contains payment/layout. The test checks no type crossover and checks escaping of Contact HTML content.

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

`lib/enquiry-success.ts` returns true only for `responseOk && responseStatus === 'sent'`. Both form handlers call this helper and open the shared `EnquirySuccessDialog` only in that branch. The API’s test result is HTTP 202 with `status: "mocked"`; disabled mode returns 503; errors have no `sent` status. Turnstile failures (403), rate limits (429), delivery rejection/timeouts (502), unavailable configuration/services (503), and network/JSON failures therefore cannot open the popup.

The genuine success branch also tracks `generate_lead`, resets the form, and then opens the dialog. Turnstile reset remains in `finally`, so it occurs after success and failure. The red/blue email identity is unrelated to the response status and does not affect the popup gate.

`components/enquiry-success-dialog.tsx` uses Base UI Dialog with explicit `role="dialog"` and `aria-modal="true"`, a title and description, a labeled X button and a Close button. Base UI modal behavior supplies focus trapping, background interaction blocking, Escape handling, backdrop dismissal, and focus management; each form passes its Send button as the return-focus target. A `role="status"` / `aria-live="polite"` message also announces the form outcome. Existing tests unit-test the shared success predicate but do not mount the React dialog or exercise its controls.

## EMAIL_MODE and Production Safety

`getEmailMode()` accepts only exact `test` and `live`; missing, unknown, and `disabled` values resolve to `disabled`. The route returns `503` in disabled mode before parsing or calling services. Test mode uses in-process rate-limit/token mocks and `deliverEnquiry` returns `mocked` without Resend. Live mode loads required server configuration and continues through rate limiting, Turnstile, token claim, then Resend.

The client sends `formType` and enquiry fields, not `EMAIL_MODE`. The parser rejects unexpected keys, so a browser cannot choose `live`, bypass checks, or override `from`/`to`. `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is intentionally public; secret Turnstile and Resend values are server-only. Source support for live mode does not verify production configuration. The actual configured mode, allowed origins, private recipient, From identity, secret values, and provider account status remain unverified by this local audit.

## Turnstile, Origin, Rate Limit, and Reliability

- **Origin:** The handler requires an exact `Origin` match against server-configured origins. If not configured, `getAllowedOrigins()` falls back to the origin from `NEXT_PUBLIC_SITE_URL`, `SITE_URL`, or the canonical site URL. Missing/mismatched origins are rejected with `403`.
- **Turnstile:** Live verification posts to Siteverify with a 5-second abort timeout, then checks success, hostname against allowed origins, and action against `contact`/`express`. The token is SHA-256 hashed and claimed once with Redis `SET NX` and a 10-minute TTL. Test mode mocks verification and claims in process. Missing, invalid, expired, wrong-host, wrong-action, and reused tokens fail closed.
- **Turnstile outage UX:** A Siteverify network error or non-2xx response currently becomes `{ success: false }`, then `403 turnstile_failed`. The form tells visitors the challenge could not be verified and asks them to complete it again. This fails closed, but a provider outage is presented like an invalid challenge rather than temporary service unavailability.
- **Rate limits:** Contact: 5 requests per 10 minutes per identifier. Express: 10 per 10 minutes. Live mode uses Upstash sliding windows; test mode uses in-process memory. No enquiry body is stored in Redis. A surfaced Redis error becomes `RateLimitUnavailableError` and the handler returns `503`, so it does not silently bypass the limit.
- **Unknown IPs and proxy trust:** `CF-Connecting-IP` is used only if `TRUST_CLOUDFLARE_PROXY=true` and the header parses as an IP. Otherwise the identifier is `unknown`, so visitors without a trusted IP share one bucket per form. This is conservative but can cause unrelated visitors to collectively exhaust a limit. Do not trust the header unless requests are behind the controlled proxy.
- **Rate-limit timeout detail:** The code sets the Upstash Ratelimit `timeout` to `0`. The installed SDK defines a positive timeout as a fail-open success response after the limit; zero disables that behavior, consistent with fail-closed intent. However, the application does not set an explicit abort signal/deadline for the Redis request. The installed Redis client retries network failures by default and can therefore delay a request before surfacing a failure. The Phase 2 document’s wording that requests fail when Redis “times out” is stronger than the source-level guarantee of a bounded timeout. A future correction should add and test a bounded transport timeout that rejects as unavailable, without enabling the SDK’s fail-open timeout response.
- **Duplicate submissions:** Both forms use a synchronous `submittingRef` guard and disable the button while submitting. Turnstile tokens are single-use server-side in live mode.
- **Request body:** The handler accepts JSON only, enforces 32 KiB both from declared length and while streaming, and cancels oversized bodies.
- **WhatsApp:** It remains a separate anchor with separate click tracking. No submit error branch opens or redirects to WhatsApp.

## Customer-Facing Error Handling

Browser-native `required` and email checks can identify missing/invalid browser input. Missing Turnstile token and widget-load errors produce visible status copy. API-level `invalid_request` errors produce generic “check the enquiry details” copy, without a field highlight. Turnstile `403` errors prompt a retry; `429` explains that the visitor should wait; `503` explains temporary unavailability and offers the separate WhatsApp option; `502` and other API failures ask the visitor to try later; network/JSON errors are described as a connection problem.

No failure branch automatically opens WhatsApp. The visitor can choose its separate link. No provider details, stack trace, recipient address, or secret is returned in API error JSON.

## Existing Test Coverage

`lib/contact-handler.test.mjs` uses injected handler dependencies and mocked `globalThis.fetch`; it does not require live Resend or Cloudflare calls. Existing coverage includes:

- Valid Contact and Express requests reach mocked delivery and return `202 mocked`.
- Invalid email, empty email, false Express readiness, and some client-controlled/unknown keys are rejected.
- Non-JSON, oversized bodies, and disallowed origins are rejected.
- Turnstile failure, wrong hostname/action, reused tokens, rate limit, and Redis-limiter failure are covered.
- Disabled mode is checked; missing and unknown `EMAIL_MODE` values default to disabled.
- Test-mode delivery does not call fetch/Resend.
- Mocked Resend requests verify server-controlled From/To, per-form Reply-To, Contact/Express content distinction, red/blue subjects and HTML accents, escaped Contact HTML, and no template crossover.
- Resend rejection and an aborted/timeout-style mocked fetch reject delivery.
- The success predicate is tested for exact `sent` and representative mocked/error conditions.

## Missing or Incomplete Test Coverage

The current suite does not individually cover missing Contact name/service/consent, missing Express name/business/phone/email/payment/layout/consent/readiness, whitespace-only names, invalid or punctuation-only phone numbers, all allowed-choice rejection cases, all field length boundaries, malformed emails with leading/trailing/consecutive local-part dots, or control characters in each field. It checks unknown keys for Contact but should also verify them for Express. It does not directly test the server’s HTTP 200 `sent` response through the handler with a mocked successful delivery.

The email test exercises both templates and one Contact HTML-escaping case, but additional edge tests could assert full HTML/plain text for every field and HTML escaping on Express. The current success-predicate test does not mount either form or prove that the dialog opens/closes in React. There are no automated UI tests for X, Close, Escape, backdrop, focus trap/restoration, or both forms’ parity. No email-confirmation tests apply unless that feature is approved.

## Prioritized Recommendations

1. **High — Tighten telephone validation without changing Contact’s required/optional decision.** Define approved international formats and digit bounds with the owner, keep Contact optional and Express required unless told otherwise, reject punctuation-only strings server-side, and add positive/negative tests for both forms. Files: `lib/contact-validation.ts`, `lib/contact-handler.test.mjs`; browser `pattern`/error copy only if agreed, in `components/enquiry-form.tsx` and `components/express-enquiry-form.tsx`.
2. **High — Improve email syntax edge validation and field feedback.** Reject leading, trailing, and consecutive dots in the local part while preserving trim normalization and 254-character bounds. Consider safe field identifiers in validation errors so server-only invalid values can be highlighted without returning submitted content. Files: `lib/contact-validation.ts`, `lib/contact-handler.ts`, `components/enquiry-form.tsx`, `components/express-enquiry-form.tsx`, `lib/contact-handler.test.mjs`.
3. **High — Bound Redis request duration while preserving fail-closed behavior.** The current SDK timeout setting disables the SDK’s fail-open path but is not a transport deadline. Add an explicit request deadline/abort that surfaces as `503` and test it; do not enable fail-open behavior. Files: `lib/contact-security.ts`, `lib/contact-handler.test.mjs`, and update `docs/phase-2-contact-backend.md`.
4. **Medium — Distinguish Turnstile provider outage from invalid challenge.** Preserve rejection, but return a service-unavailable result for Siteverify transport/non-2xx failures so visitors are not told to repeat a challenge during an outage. Keep bad/expired/mismatched challenges as a `403`. Files: `lib/contact-security.ts`, `lib/contact-handler.ts`, both form components, and `lib/contact-handler.test.mjs`.
5. **Medium — Expand server validation and delivery tests.** Cover missing and malformed fields for both discriminants, lengths/control characters, approved choice enforcement, reply address/header constraints, successful handler `200 sent`, Express escaping, and status-code handling. Files: `lib/contact-handler.test.mjs`; add no UI dependency unless a browser/component test framework is approved.
6. **Owner decision — Email confirmation.** Decide whether typo reduction outweighs mobile friction. If approved, apply consistently to both forms and choose client-only convenience versus server-enforced request-contract validation. Files: both form components; for server enforcement also `lib/contact-validation.ts` and `lib/contact-handler.test.mjs`.
7. **Later phase — Delivery event webhook.** Implement only if operational monitoring/alerts are needed. Verify signatures, deduplicate event IDs, log minimal metadata, and keep webhook processing independent of normal form delivery. Add persistence only if durable status history, cross-instance idempotency, or dashboards require it. Candidate files: a new `app/api/resend-webhook/route.ts`, a focused webhook verification/event module, tests, and an approved persistence/alerting layer if justified; do not change `/api/contact` success semantics.

## Owner Decisions and Unverified External Configuration

Owner decisions required before any correction: acceptable phone formats and whether Contact phone remains optional; whether email confirmation justifies added friction; whether to add structured field errors; acceptable Redis request deadline; whether delivery-event alerts/history are operationally necessary.

Not established by this audit: production `EMAIL_MODE`; whether required Resend/Turnstile/Upstash values are present and valid; production origin/proxy configuration; actual Resend account/domain status; email event/webhook configuration; mail-server acceptance; inbox placement; spam filtering; or whether the owner sees messages. These require approved operational checks and must not be inferred from local source or test success.

## Phase 2.1 Implementation Outcome

The Phase 2.1 validation hardening was implemented locally after the audit findings were approved:

- Names now require at least 2 characters after trimming, reject control characters, and are limited to 100 characters. Existing business-name and message limits remain enforced server-side.
- Email validation now checks one `@`, local-part syntax and length, dot placement, domain-label syntax and lengths, total address length, and IDN domains via built-in ASCII conversion. It trims outer whitespace and performs no DNS lookup or mailbox-ownership check.
- Contact phone remains optional; Express WhatsApp number remains required. Supplied numbers must contain 7–15 digits, use supported `+`, spaces, hyphens and balanced digit-containing brackets, and stay within the existing 40-character bound. Only outer whitespace is trimmed; the visitor’s entered number formatting is retained and no country code is added.
- Contact project details remain optional, consistent with the existing form requirement. Missing and whitespace-only details normalize to an empty value.
- Server validation now returns HTTP 400 with `error.code: "validation_error"`, a generic message, and safe field-keyed messages. Both forms associate messages with controls, mark invalid fields accessibly, focus the first invalid field, clear a field error when that control changes, and preserve entered values after failure.
- Automated tests now cover Contact and Express required fields, email syntax and limits, telephone formats and limits, approved Express choices, readiness and consent, optional Contact fields, field-error responses, client routing overrides, existing email escaping/templates, Resend failure handling, and the unchanged success predicate.

The `POST /api/contact` contract for valid submissions, Resend SDK call, server-controlled From/To, validated visitor Reply-To, red Contact and blue Express templates, delivery errors, `EMAIL_MODE`, Turnstile, Upstash rate limits, and success popup gate were not changed. The automated test suite uses mocks only. Actual Resend acceptance, recipient mail-server delivery, inbox placement, and mailbox visibility still require separate approved owner/provider-dashboard verification; none were checked during implementation.
