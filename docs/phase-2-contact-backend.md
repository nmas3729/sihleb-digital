# Phase 2 Contact and Express Enquiry Backend

## Scope

The `/contact` and `/express` forms submit through Server Actions. Those actions strictly adapt their `FormData` into the shared `createContactPostHandler`; the retained `POST /api/contact` route calls the same handler. Both paths therefore share delivery mode, validation, Origin, request-size, rate-limit, Turnstile and delivery behavior. Enquiries are not persisted to an application database. Website Check remains on its separate `/api/website-audit` flow.

## Request and response

The legacy endpoint accepts JSON only and enforces a 32 KiB request-body limit while streaming. Server Actions are capped at 32 KiB by `experimental.serverActions.bodySizeLimit`; the adapter also serializes into the shared handler, which enforces the same 32 KiB bound. The canonical form types and Turnstile actions are `contact` and `managed-plan`. Each form has an allowlist, field limits and approved choices. Both paths require an allowed browser `Origin`, form consent and a Turnstile token. Unknown fields, including client-provided delivery mode, recipient, sender or verification-success flags, are rejected.

Successful Resend delivery returns HTTP 200 with `{ "status": "sent" }` on the legacy route and `{ status: "sent" }` from a Server Action. In `EMAIL_MODE=test`, the in-process mock returns HTTP 202 / `{ "status": "mocked" }` on the route and `{ status: "mocked" }` from the action; no email is sent and the UI does not treat it as a lead. Disabled or unavailable services return a controlled error response. Rate limits return HTTP 429 on the route and a matching structured action error.

Responses never include submitted form fields, provider credentials or stack traces. No enquiry values, challenge tokens or credentials are sent to analytics.

## Processing flow

1. Confirm that server-only `EMAIL_MODE` is `test` or `live`; `disabled`, missing, empty or unknown values fail closed without delivery.
2. For Server Actions, Next.js checks Origin against Host / `X-Forwarded-Host`; the shared application handler additionally requires an exact allowed Origin, including rejecting a missing Origin. The legacy route also requires an exact allowed Origin. Validate request type, size, form type, fields and consent before consuming rate limits or calling external verification.
3. In live mode, read the optional server configuration lazily; missing required live configuration returns an unavailable response rather than failing a build or health check.
4. Apply a separate rate limit for each form.
5. Verify Turnstile and check its hostname and form action. In test mode, Siteverify is mocked in process; no Cloudflare request is made.
6. Hash and claim the challenge token for single use.
7. In test mode, return a mock result. In live mode, send an email through Resend and report success only if Resend accepts it.

Contact is limited to 5 requests per hour per IP bucket; Managed Website Plans is limited to 3 per hour per IP bucket. Both entry points use the Redis prefixes `rl:contact` and `rl:express`. The message body is never stored in Redis. Test mode uses in-process limits. In live mode, missing or untrusted IPs share the `unknown` bucket. When Redis is unavailable, requests fail closed with a service-unavailable response.

## IP and origin handling

`ALLOWED_ORIGINS` is a comma-separated list of origins, not URLs with paths. If unset, the endpoint allows only the origin derived from `NEXT_PUBLIC_SITE_URL`, then `SITE_URL`, then the canonical site URL. Preview and local environments should set their own allowed origin explicitly.

Proxy headers are untrusted by default. Only when `TRUST_CLOUDFLARE_PROXY=true` may the application use a valid single `CF-Connecting-IP` value, and only if Cloudflare genuinely proxies application traffic and sanitizes that header. `X-Forwarded-For` and `X-Real-IP` are never used as the visitor identity. Without that opt-in, or when the trusted header is missing or malformed, requests share the `unknown` rate-limit bucket. Do not enable the setting based on assumption; the owner must confirm the actual proxy topology separately.

Turnstile's configured widget hostname must match an origin in `ALLOWED_ORIGINS`. The Contact widget/action uses `contact`; the Managed Website Plans widget/action uses `managed-plan`. Unrelated or mismatched actions are rejected.

## Server configuration

Set these names in the deployment environment; do not prefix secrets with `NEXT_PUBLIC_`:

- `EMAIL_MODE`: `disabled`, `test`, or `live`. Set explicitly for each environment.
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL` (required for live mode; it must be explicitly supplied and valid. No fallback sender is used.)
- `CONTACT_EMAIL`
- `TURNSTILE_SECRET_KEY`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (public widget key; Next.js embeds this value in the client bundle, so set it for the image build as well as the runtime)
- `ALLOWED_ORIGINS` (optional; required for non-canonical preview/local origins)
- `TRUST_CLOUDFLARE_PROXY` (optional; set to exact `true` only if Cloudflare genuinely proxies the application and sanitizes `CF-Connecting-IP`)
- `SITE_URL` and `NEXT_PUBLIC_SITE_URL` (optional site-origin configuration)

Configure preview with `EMAIL_MODE=disabled` unless the owner has deliberately set up test mode. Production must use `EMAIL_MODE=live` only after an explicitly approved sender, Resend, Turnstile, Redis, and the production allowed origin are configured. Missing or unknown mode never infers live from `NODE_ENV`. Test mode does not require live Resend credentials and never contacts Resend.

## Privacy and security

- Resend sends the validated name, business, email, phone, consent acknowledgement and relevant enquiry fields to the configured recipient. Reply-To is the validated visitor email; To and From are server-controlled.
- Email subject is fixed by form type; email HTML escapes submitted values.
- No database or Redis message-body persistence is used. Redis stores rate-limit counters and hashed Turnstile token-use markers only.
- Turnstile is required in live mode. Missing, invalid, expired, reused, wrong-host or wrong-action challenges are rejected.
- WhatsApp is a separate optional link; form submission never opens WhatsApp.
- Analytics events contain only the form type and approved non-personal service/package categories. `generate_lead` is sent only after a live Resend acceptance response.

## Tests

Run the full contact/backend suite, including direct Server Action tests, with:

```sh
pnpm test:contact
```

The repository's installed TypeScript compiler is used through `scripts/register-typescript-loader.mjs`; no test runner is downloaded. Tests use mocks and do not call Cloudflare, Resend, Upstash or production services. TypeScript, ESLint, `git diff --check` and the production build should also pass.

## Owner setup actions

1. Create/configure a Cloudflare Turnstile widget for each hostname that will serve the forms, including any preview hostname deliberately enabled; use action `contact` and `managed-plan` respectively.
2. Add server-only Resend, Turnstile secret and Upstash REST credentials to the appropriate deployment environment, plus an explicitly approved `RESEND_FROM_EMAIL` sender for live delivery.
3. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in the image build and runtime environment, `ALLOWED_ORIGINS`, and an explicit `EMAIL_MODE` for each environment.
4. Set `TRUST_CLOUDFLARE_PROXY=true` only after confirming Cloudflare is the actual proxy and sanitizes `CF-Connecting-IP`; otherwise leave it unset.
5. Keep previews disabled by default. Confirm live settings and recipient/from addresses in the approved operations workflow before enabling production email. Production settings and proxy topology were not inspected for this local change.
