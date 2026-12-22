# Phase 2 Contact and Express Enquiry Backend

## Scope

`POST /api/contact` handles the Contact and SihleB Express forms. It validates and emails each enquiry when server-side delivery is enabled. It does not persist enquiries to an application database. Website Check remains on its separate `/api/website-audit` flow.

## Request and response

The endpoint accepts JSON only, with a 32 KiB request-body limit. `formType` is `contact` or `express`; each form has its own allowlisted fields, length limits and choices. The request must include the browser `Origin`, required form consent and a Turnstile token. Unknown fields, including client-provided delivery mode, recipient, sender or verification-success flags, are rejected.

Successful Resend delivery returns HTTP 200 with `{ "status": "sent" }`. In `EMAIL_MODE=test`, a mock transport returns HTTP 202 with `{ "status": "mocked" }`; no email is sent and the client must not treat it as a lead. Disabled or unavailable services return a controlled error response. Rate limits return HTTP 429 and `Retry-After`.

Responses never include submitted form fields, provider credentials or stack traces. No enquiry values, challenge tokens or credentials are sent to analytics.

## Processing flow

1. Confirm that server-only `EMAIL_MODE` is `test` or `live`; a missing or unknown value is disabled.
2. Validate request content type, size, Origin, form type, fields and consent.
3. In live mode, read the optional server configuration lazily; missing required live configuration returns an unavailable response rather than failing a build or health check.
4. Apply a separate rate limit for each form.
5. Verify Turnstile and check its hostname and form action. In test mode, Siteverify is mocked in process; no Cloudflare request is made.
6. Hash and claim the challenge token for single use.
7. In test mode, return a mock result. In live mode, send an email through Resend and report success only if Resend accepts it.

Contact is limited to 5 requests per 10 minutes per IP bucket; Express is limited to 10 per 10 minutes per IP bucket. The message body is never stored in Redis. When Redis is unavailable or times out, live requests fail closed with HTTP 503.

## IP and origin handling

`ALLOWED_ORIGINS` is a comma-separated list of origins, not URLs with paths. If unset, the endpoint allows only the origin derived from `NEXT_PUBLIC_SITE_URL`, then `SITE_URL`, then the canonical site URL. Preview and local environments should set their own allowed origin explicitly.

The handler does not trust `X-Forwarded-For`. `CF-Connecting-IP` is used only when `TRUST_CLOUDFLARE_PROXY=true`; otherwise requests share a conservative `unknown` rate-limit bucket. This is intentional because the Next.js Route Handler does not expose a verified socket address in this deployment.

Turnstile's configured widget hostname must match an origin in `ALLOWED_ORIGINS`. Set the widget's action to `contact` or `express` to match the request form type.

## Server configuration

Set these names in the deployment environment; do not prefix secrets with `NEXT_PUBLIC_`:

- `EMAIL_MODE`: `disabled`, `test`, or `live`. Set explicitly for each environment.
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `CONTACT_EMAIL`
- `TURNSTILE_SECRET_KEY`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (public widget key; Next.js embeds this value in the client bundle, so set it for the image build as well as the runtime)
- `ALLOWED_ORIGINS` (optional; required for non-canonical preview/local origins)
- `TRUST_CLOUDFLARE_PROXY` (optional; set to `true` only behind the controlled Cloudflare proxy)
- `SITE_URL` and `NEXT_PUBLIC_SITE_URL` (optional site-origin configuration)

Configure preview with `EMAIL_MODE=disabled` unless the owner has deliberately set up test mode. Production must use `EMAIL_MODE=live` only after Resend, Turnstile, Redis, and the production allowed origin are configured. The application never infers live mode from `NODE_ENV`.

## Privacy and security

- Resend sends the validated name, business, email, phone and relevant enquiry fields to the configured recipient. Reply-To is the validated visitor email; To and From are server-controlled.
- Email subject is fixed by form type; email HTML escapes submitted values.
- No database or Redis message-body persistence is used. Redis stores rate-limit counters and hashed Turnstile token-use markers only.
- Turnstile is required in live mode. Missing, invalid, expired, reused, wrong-host or wrong-action challenges are rejected.
- WhatsApp is a separate optional link; form submission never opens WhatsApp.
- Analytics events contain only the form type and approved non-personal service/package categories. `generate_lead` is sent only after a live Resend acceptance response.

## Tests

Run the focused mocked handler tests with:

```sh
node --test lib/contact-handler.test.mjs
```

They use injected in-process dependencies and do not call Cloudflare, Resend, Upstash or production services. TypeScript, ESLint, `git diff --check` and the production build should also pass.

## Owner setup actions

1. Create/configure a Cloudflare Turnstile widget for each hostname that will serve the forms, including any preview hostname deliberately enabled.
2. Add the server-only Resend, Turnstile secret and Upstash REST credentials to the appropriate deployment environment.
3. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in the image build and runtime environment, `ALLOWED_ORIGINS`, and an explicit `EMAIL_MODE` for each environment.
4. Keep previews disabled by default. Confirm live settings and the recipient/from addresses before enabling production email.
5. Test with provider dashboards only after deployment approval; this implementation task makes no external service calls.
