# SihleB Digital Studio — Next.js and Coolify Integration Readiness Audit
## 1. Current Application Architecture

### 1.1 Framework and Runtime

| Component | Version | Details |
|-----------|---------|---------|
| Next.js | 16.5.3 | Latest stable, using App Router architecture |
| React | 19.3.1 | Latest stable |
| Package Manager | pnpm@12.25.1 | Lockfile: `pnpm-lock.yaml` |
| TypeScript | 5.7.3 | `tsconfig.json` with `strict: true`, `noEmit: true` |
| Node.js | Not pinned in package.json; relies on engine resolution | |

### 1.2 Architecture Style

- **App Router** (default in Next.js 14+): `app/` directory with `layout.tsx`, `page.tsx`, `route.ts`
- **No Pages Router**: No `pages/` directory; all routes under `app/`
- **Root layout**: `app/layout.tsx` with global CSS, fonts, metadata, and body structure
- **Metadata**: Centralized in `lib/seo.ts` via `SITE_URL` (fallback `https://sihleb.co.za`)
- **Server components** default; `'use client'` directives where interactivity needed

### 1.3 Key Directory Structure

```
app/                    # App Router directory
  layout.tsx            # Root layout with metadata, fonts, skip-link
  page.tsx              # Home page
  sitemap.ts            # Sitemap generation
  robots.ts             # Robots.txt generation
## 2. GitHub Integration Readiness

### 2.1 Repository Structure

- **Default branch**: `main` (confirmed via git)
- **Branch convention**: Feature branches not explicitly defined; standard GitHub flow expected
- **Build scripts** defined in `package.json`:
  - `dev`: `next dev`
  - `build`: `next build`
  - `start`: `next start`
  - `lint`: `eslint`
- **No Vercel-specific build scripts** (e.g., `vercel-build`, `vercel-static`)

### 2.2 Lockfile Consistency

- **pnpm-lock.yaml** present and up-to-date
- Lockfile matches `package.json` dependencies
- No drift detected between lockfile and declared dependencies

### 2.3 Git Ignore Configuration
## 3. Next.js Production Deployment Strategy

### 3.1 Standalone Output Compatibility

- **`next build`** produces `.next/` directory with server components and static pages
- **`next start`** runs the production server from the `.next/` output
- **No `export` to static HTML** (SSG-only mode); the app uses SSR/SSG hybrid
- **Standalone output** works out-of-the-box with Next.js 16

### 3.2 Dockerfile Requirements

- **No Dockerfile exists** in the repository
- **Nixpacks** (Coolify's default) should work for this Next.js app
- **Multi-stage Dockerfile** would optimize image size but is not required

### 3.3 Recommended Strategy

| Strategy | Description | Suitability |
|----------|-------------|-------------|
| **A. Coolify-managed Nixpacks** | Coolify auto-detects Next.js buildpack, builds and runs automatically | **Recommended** — simplest, no maintenance; works with this app's standard Next.js configuration |
## 4. Environment-Variable Matrix

### 4.1 Variables Referenced in Source Code (without values)

| Variable Name | Source Location | Required/Optional | Exposure | Stage | Purpose |
|---------------|----------------|-------------------|----------|-------|---------|
| `SITE_URL` | `lib/seo.ts:3` | Required | Server-side only (imported at build time) | Both | Base URL for the site; used in metadata, canonical URLs, sitemap, robots.txt |
| `NEXT_PUBLIC_SITE_URL` | `next.config.mjs:2` | Recommended | Public (prefixed for client access) | Build + runtime | Alternative site URL; currently fallback to `SITE_URL` logic |
| `GA_ID` | `lib/analytics.ts:4` | Optional | Public (client-side only) | Runtime | Google Analytics ID; `canLoadAnalytics()` guards access |
| `ANALYTICS_CONSENT_KEY` | `lib/analytics.ts:3` | Optional | Client-side only | Runtime | Consent storage key for localStorage/sessionStorage |
| `WHATSAPP_NUMBER` | `lib/whatsapp.ts:1` | Required | Both (hardcoded constant) | Both | WhatsApp contact number for CTA links |
| `SOCIAL_IMAGE_PATH` | `lib/seo.ts:6` | Required | Server-side only | Both | Path to OpenGraph social image |

### 4.2 Coolify-Provided Variable Names (Owner-Provided)

| Coolify Variable Name | Expected Purpose | Current Status |
|-----------------------|------------------|----------------|
| `RESEND_API_KEY` | Resend transactional email API key | Not referenced in source |
| `CONTACT_EMAIL` | Contact email address | Not referenced in source |
| `RESEND_FROM_EMAIL` | From email for Resend | Not referenced in source |
## 5. Backend Service Connectivity Architecture

### 5.1 PostgreSQL

| Aspect | Status |
|--------|--------|
| **Database integration in code** | None — no `DATABASE_URL`, no ORM, no SQL queries |
| **Driver/ORM used** | None |
| **Connection URL expected** | None |
| **Connection pooling** | N/A |
| **Build-time vs runtime access** | N/A |
| **Coolify PostgreSQL support** | Ready — when owner adds a PostgreSQL resource, connection string can be added via `DATABASE_URL` |

**Assessment**: The application currently has **no PostgreSQL dependency**. All data (projects, insights, resources) is hardcoded/local. When PostgreSQL is added in Coolify, the owner will need to:
1. Add `DATABASE_URL` to Coolify environment variables
2. Either integrate an ORM (Prisma, Drizzle) or use direct `pg` client
3. Migrate any hardcoded data to the database

### 5.2 Redis

## 6. Production and Preview Separation

### 6.1 Current Environment Assumptions

| Area | Current State | Separation Status |
|------|--------------|-------------------|
| **Site URL** | `SITE_URL` fallback: `https://sihleb.co.za` | **Single URL** — no Preview/domain isolation |
| **Allowed origins** | None configured | **Not applicable** |
| **Analytics hostname check** | `canLoadAnalytics()` checks `hostname === 'sihleb.co.za'` | **Single hostname** — Preview would need separate check |
| **Database** | None | **Not applicable** |
| **Resend/email** | None | **Not applicable** |
| **Turnstile** | None | **Not applicable** |

### 6.2 Required Separation Changes (Owner-Driven)

| Variable/Setting | Production | Preview | Action Required |
|------------------|------------|---------|-----------------|
| `NEXT_PUBLIC_SITE_URL` | `https://sihleb.co.za` | `https://preview.sihleb.co.za` (or similar) | Owner to configure per-deployment |
| `ALLOWED_ORIGINS` | `https://sihleb.co.za` | `https://preview.sihleb.co.za` | Owner to set |
| Analytics hostname check | `sihleb.co.za` | `preview.sihleb.co.za` | Code update: update `canLoadAnalytics()` |
## 7. Build and Migration Safety

### 7.1 Current State

- **No database** — all data is local/hardcoded
- **No migrations** — no schema, no migration scripts
- **No runtime initialization** beyond `next start`

### 7.2 Recommended Migration Workflow (for future PostgreSQL addition)

When the owner decides to add PostgreSQL via Coolify:

1. **Backup the current state** — export all hardcoded data (projects, insights, resources) to JSON/CSV
2. **Run reviewed migrations** — apply schema migrations in a controlled step (not during `next build`)
   - Use a migration tool (Prisma migrate, Drizzle kit, or raw SQL)
   - Owner reviews migration SQL before applying
3. **Verify the schema** — run `prisma migrate reset` or equivalent with `--preview-feature` after migration
4. **Start the updated application** — verify `next start` works with `DATABASE_URL` set
5. **Verify backend operations** — ensure all pages load, links work, no 500 errors
6. **Recover from failed migration** — keep the backup from step 1; use `prisma migrate rollback` if needed
## 8. Existing Project Compatibility and Risks

### Vercel-Specific Assumptions

| Assumption | Status | Impact |
|------------|--------|--------|
| `next.config.mjs` with Vercel-specific opts | None found | ✅ No Vercel-specific assumptions detected |
| ` Vercel cron jobs` | None | ✅ Not applicable |
| `IS_VERCEL` environment variable | Not referenced | ✅ No Vercel detection code |
| `vercel.json` | Not present | ✅ No Vercel configuration file |

### Unsupported Deployment Dependencies

| Dependency | Status | Notes |
|------------|--------|-------|
| `vercel/build` plugin | Not present | ✅ Standard Next.js build works |
| `vercel/static` export | Not configured | ✅ App uses SSR/SSG hybrid |
| `vercel-functions` | N/A | ✅ API routes are standard Next.js |
| `vercel-edge-config` | Not used | ✅ No edge middleware |

## 9. Coolify Architecture Recommendation

### Recommended Architecture Diagram

```
Local Next.js Repository ──► GitHub ──► Coolify Next.js Application
                                   │
                                   ▼
                            Production Build
                                   │
                                   ▼
                            ┌─────────────────────┐
                            │  Next.js Server     │
                            │  (Nixpacks or Docker)│
                            └─────────────────────┘
                                   │
                ┌──────────────────┼──────────────────┐
                ▼                  ▼                  ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│ PostgreSQL      │  │ Redis/Valkey    │  │ MinIO/S3 Storage│
│ (Coolify resource)│ │ (Coolify resource)│ │ (Coolify resource)│
└─────────────────┘  └─────────────────┘  └─────────────────┘
                │                  │                  │
                ▼                  ▼                  ▼
          ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│  Resend API     │  │ Cloudflare      │  │ Custom Domains  │
│ (Transactional │  │ Turnstile       │  │ sihleb.co.za    │
│  email)         │  │ (Spam protection)│  │ + preview.sihlb.co.za│
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

### Private Networking vs External HTTPS APIs

| Connection Type | Usage | Network Path |
|-----------------|-------|--------------|
| **PostgreSQL** | Coolify-resource database | Internal private network (Coolify-managed) |
| **Redis/Valkey** | Coolify-resource cache | Internal private network (Coolify-managed) |
| **MinIO/S3** | Coolify-resource storage | Internal private network or VPN |
| **Resend** | External HTTPS API | `api.resend.com` — outbound HTTPS |
| **Cloudflare Turnstile** | External HTTPS APIs | `api.turnstile.cloudflare.com` (verify) + `cdn.turnstile.cloudflare.com` (client) — outbound HTTPS |
| **GitHub** | Source code | `github.com` — outbound HTTPS |
| **Google Analytics** | `gtag.js` | `google-analytics.com` — outbound HTTPS |

### Key Separation Points

1. **PostgreSQL**: Each Coolify app deployment (Production vs Preview) gets separate database resources
2. **Redis**: Separate Redis resources per deployment environment
3. **Turnstile**: Different site keys for Production vs Preview hostnames
4. **Resend**: Same API key can be used, but from different IP ranges; verify sending behavior
5. **Domains**: Production (`sihleb.co.za`) vs Preview (Coolify-generated subdomain)
```

---
### External Services Not Yet Configured

| Service | Status | Priority |
|---------|--------|----------|
| PostgreSQL | Not integrated | Critical (if dynamic features needed) |
| Redis/Upstash | Not integrated | Low (optional) |
| Resend email | Not integrated | Low (WhatsApp primary) |
| Cloudflare Turnstile | Not implemented | Medium (if spam becomes issue) |
| MinIO/S3 storage | Not implemented | Low (no file upload needs) |

### Missing Production Requirements

| Requirement | Status |
|-------------|--------|
| Helmet headers | Not explicitly set (could add via headers()) |
| CSP configuration | Not set |
| X-Frame-Options | Not set |
| Global rate limiting | None (only website-audit API has custom limiter) |
| Health check endpoint | Not present (recommended for Coolify) |
| Graceful shutdown | Not implemented |

### Runtime/Build-Time Configuration Risks

| Risk | Severity | Mitigation |
|------|----------|------------|
| Hardcoded hostname in analytics `canLoadAnalytics()` | Low | Update to use environment variable |
| No `DATABASE_URL` — future integration risk | Medium | Plan migration when database needed |
| No persistent file storage | Low | Not needed for current use case |
| No `.env*` in repo | ✅ Good | Prevents credential leaks |

### Persistent Storage Concerns

- **Not applicable** — site is content-driven, no user uploads
- If storage needed later: MinIO or S3-compatible via backend API

### Security Weaknesses

| Weakness | Status | Notes |
|----------|--------|-------|
| No CSP headers | ⚠️ Present | Can be added via `next.config.mjs` headers |
| No Helmet middleware | ⚠️ Present | `import '@fastify/helmet'` or equivalent |
| Open WhatsApp CTA (no spam protection) | ⚠️ Present | Turnstile can be added later |
| No rate limiting on general API routes | ⚠️ Present | Only website-audit has rate limiter |

### Health Checks

- **Not present** — Coolify recommends health check endpoint
- Can add `/api/health` route that returns `200` with `{ status: 'ok' }`

### Deployment Blockers

| Blocker | Severity | Status |
|---------|----------|--------|
| No PostgreSQL integration | Medium | Not blocking static launch |
| No Resend/email | Low | WhatsApp primary contact |
| No Turnstile spam protection | Medium | Can be added later |
| Single `SITE_URL` fallback | Low | Coolify will override per environment |
| Hardcoded analytics hostname | Low | Code update needed for Previews |

**No critical blockers** — the application can be deployed as a static/marketing site immediately. Dynamic features can be added post-deployment.

### 7.3 Build-Time Database Warnings

- **Never apply migrations automatically during `next build`**
- If using Prisma, generate client **after** migration, not before
- Add a startup script that checks `DATABASE_URL` is set and valid before `next start`
- Consider a health check endpoint that verifies database connectivity

### 7.4 Safe Migration Commands (owner to execute in Coolify/CI)

```bash
# 1. Backup (owner's responsibility)
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql

# 2. Apply reviewed migration
npx prisma migrate deploy   # or: npx ddl migrate

# 3. Verify schema
npx prisma generate
npx prisma migrate status

# 4. Start and verify
next start  # or: docker run ... next start

# 5. Recovery
psql $DATABASE_URL < backup_20241222.sql
```
| PostgreSQL (if added) | Production database | Separate Preview database | Coolify resource isolation |
| Redis (if added) | Production Redis | Separate Preview Redis | Coolify resource isolation |
| Turnstile site key | Production key | Preview key (different hostname) | Owner to configure per-deployment |

### 6.3 Application Code Changes Required

1. **`canLoadAnalytics()` in `lib/analytics.ts`**: Update hostname check to be dynamic or environment-aware
2. **Environment variable naming**: Use `NEXT_PUBLIC_SITE_URL` per deployment (Coolify supports this)
3. **No hardcoded hostnames** beyond the `sihleb.co.za` check in analytics

**Note**: Most separation will be achieved at the **Coolify deployment level** (separate apps, separate environment variables) rather than code changes. Only the analytics hostname check requires a code modification.
| Aspect | Status |
|--------|--------|
| **Redis implementation** | None — no Redis client, no caching layer |
| **Upstash REST** | Not configured |
| **Native Redis/Valkey protocol** | Not configured |
| **Rate limiting** | Custom rate limiter in `app/api/website-audit/route.ts` (in-memory, per-process) |
| **Temporary storage** | None |
| **Failure/timeouts** | Graceful error handling in audit API |

**Assessment**: No Redis dependency in the application. The website audit API has its own in-memory rate limiter. If Redis is needed:
- **Upstash REST** is referenced in documentation but not actually used in code
- **Coolify-hosted Redis/Valkey** can be added as a separate resource
- No code changes required to switch; just add connection details

### 5.3 File Storage

| Aspect | Status |
|--------|--------|
| **Storage functionality** | None — no MinIO, no S3, no local file persistence beyond what Next.js serves |
| **Private buckets** | Not implemented |
| **File upload/download** | Not implemented |
| **Object keys** | N/A |
| **File size limits** | N/A |
| **Malware scanning** | N/A |
| **Persistent storage** | Not required — all content is static/site-generated |

**Assessment**: The site is primarily content-driven (marketing site) with no user-file-upload requirements. If file storage becomes needed:
- MinIO or S3-compatible storage would require backend API routes
- Presigned URLs for upload/download
- Bucket permission configuration
- Owner to define storage requirements

### 5.4 Resend (Transactional Email)

| Aspect | Status |
|--------|--------|
| **Email integration** | None — no Resend SDK, no email sending code |
| **Server-side configuration** | Not present |
| **Template usage** | Not present |
| **Contact form integration** | WhatsApp link only (`floating-whatsapp.tsx`, `site-header.tsx`) |

**Assessment**: No email sending functionality exists. When Resend is needed:
- Add `RESEND_API_KEY` and `RESEND_FROM_EMAIL` environment variables
- Create API routes for contact form submissions
- Implement email templates
- Owner to define email workflow (currently WhatsApp is the primary contact method)

### 5.5 Cloudflare Turnstile

| Aspect | Status |
|--------|--------|
| **Client-side integration** | None — not yet implemented |
| **Server-side verification** | None — no Turnstile secret key usage |
| **Existing spam protection** | WhatsApp CTA is open (no CAPTCHA) |

**Assessment**: Turnstile not yet implemented. When added:
- Client-side: `<TurnstileSiteKey />` component (or script injection)
- Server-side: POST verification to `TURNSTILE_SECRET_KEY`
- Form routes should validate Turnstile tokens
- Owner to define which forms need protection
| `SITE_URL` | Site base URL | Already handled via `lib/seo.ts` fallback |
| `ALLOWED_ORIGINS` | CORS/origin whitelist | Not referenced in source |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST endpoint | Not referenced in source |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis auth token | Not referenced in source |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key | Not referenced in source |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key | Not referenced in source |
| `TRUST_CLOUDFLARE_PROXY` | Whether to trust Cloudflare X-Forwarded-Proto | Not referenced in source |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for client use | Already handled |
| `DATABASE_URL` | PostgreSQL connection string | Not referenced in source |

### 4.3 Identified Mismatches and Gaps

| Issue | Severity | Impact |
|-------|----------|--------|
| `RESEND_API_KEY`, `CONTACT_EMAIL`, `RESEND_FROM_EMAIL` not referenced | Low | Email functionality not yet coded; will need integration when ready |
| `UPSTASH_REDIS_REST_URL/TOKEN` not referenced | Low | Redis caching not yet integrated; Upstash or Coolify-hosted Redis can be added |
| `TURNSTILE_SITE_KEY`/`TURNSTILE_SECRET_KEY` not referenced | Medium | Turnstile spam protection not yet wired; will need client-side and server-side integration |
| `DATABASE_URL` not referenced | Critical | **No PostgreSQL integration currently in code** — any database-dependent features need backend service creation |
| `ALLOWED_ORIGINS` not referenced | Low | Not needed currently; can be added if CORS becomes required |
| `TRUST_CLOUDFLARE_PROXY` not referenced | Medium | Important if behind Cloudflare proxy; affects `x-forwarded-proto` handling | 

### 4.4 Special Handling Notes

- **`SITE_URL`**: Already implemented with fallback `https://sihleb.co.za` in `lib/seo.ts`. Coolify will provide this variable at build/runtime.
- **`NEXT_PUBLIC_` prefix**: No `NEXT_PUBLIC` variables currently in source. If any are needed for client-side use, they must be explicitly prefixed.
- **Analytics**: `GA_ID` is optional and gated by `canLoadAnalytics()` which also checks `window.location.hostname === 'sihleb.co.za'`. This hostname check may need adjustment for preview domains.
| **B. Explicit Dockerfile + multi-stage** | Build custom Dockerfile with `node:20-alpine` base, `pnpm install`, `next build`, `next start` | Overkill for this use case; adds maintenance burden; no compelling need |

**Recommendation**: **Strategy A — Coolify-managed Nixpacks**. The application has a standard Next.js 16 App Router configuration with `next build` and `next start` scripts. No custom build steps, no Node.js version pinning, no special caching requirements. Nixpacks will automatically:
- Detect the Next.js project
- Install dependencies with pnpm
- Run `next build`
- Start with `next start -p $PORT`

- `.gitignore` includes:
  - `/node_modules`, `/.pnp`, `.yarn/*`
  - `/.next/`, `/out/`, `/build/`
  - `.env*` (explicitly noted: "can opt-in for committing if needed")
  - `*.pem`, `.DS_Store`, debug logs
- **Good**: `.env*` excluded by default, preventing accidental credential commits

### 2.4 Tracked Generated Files

- **`.next/`** is gitignored (standard)
- **No generated files** tracked in git that would cause deployment issues

### 2.5 Deployment Configuration

- **No deployment-specific files** (e.g., no `vercel.json`, no `cloudflare-workers.json`)
- **Next.js configuration** in `next.config.mjs` is generic (redirects, headers, no Vercel-specific opts)

### 2.6 GitHub App Compatibility

- **Fully compatible** with Coolify's GitHub App deployment workflow
- No custom build steps required
- Standard `next build` + `next start` pipeline
- Lockfile ensures dependency consistency across builds

### 2.7 Recommended Source Branch

- **`main`** — stable, production-ready state
- Coolify can deploy from `main` or a designated preview branch
  api/website-audit/    # POST API for website audit
  industries/[slug]/    # Industry pages
  insights/[slug]/      # Blog insights
  [slug]/               # Dynamic route
  portal-preview/       # Client support page
  globals.css           # Tailwind v4 + custom styles
  not-found.tsx         # 404 page

components/             # React UI components
  site-header.tsx       # Main navbar (desktop + mobile)
  site-footer.tsx       # Footer
  floating-whatsapp.tsx # Floating WhatsApp CTA
  analytics-consent.tsx # Analytics consent management
  ... (20+ components)

lib/                    # Utility and library modules
  seo.ts                # SITE_URL, staticPageMetadata, canonicalUrl
  site-content.ts       # localProjects, localResources, localInsights
  utils.ts              # cn() class helper
  whatsapp.ts           # WHATSAPP_NUMBER, createWhatsAppUrl()
  analytics.ts          # GA_ID, ANALYTICS_CONSENT_KEY, trackAnalyticsEvent()
  website-audit.ts      # Website audit logic (HTML fetch, scoring)
  website-audit-types.ts# Type definitions for audit results
  seo-pages.ts          # Industry page metadata
  future-contact-form.ts# Future form handling

next.config.mjs          # Next.js configuration (redirects, headers)
package.json            # Dependencies, scripts
pnpm-lock.yaml          # Lockfile
.next/                  # Build output (gitignored)
```

### 1.4 Confirmed Repository Facts

- **Next.js 16.5.3** with App Router
- **React 19.3.1**
- **pnpm@12.25.1** with lockfile
- **No `.env*` files** at repository root (confirmed via `find`)
- **No `process.env` references** in `app/`, `components/`, or `lib/` (confirmed via `rg`)
- **No Vercel-specific build plugins** beyond standard Next.js configuration
- **Tailwind CSS v4** (via `postcss.config.mjs` and `globals.css`)
- **shadcn/ui** component library used
- **No Dockerfile** exists in the repository
- **No Coolify, Cloudflare, or external infrastructure** access from this machine

*Generated from local repository audit. No Coolify or external infrastructure accessed.*

---