# Google Indexing Readiness Audit

## Current follow-up — 2026-12-24

The audit below is a historical record of an earlier source/build state; its old route counts and environment observations are not current. A follow-up against the current local production build verified 50 unique, indexable sitemap URLs; unique titles and descriptions; route-specific canonicals; valid JSON-LD; and 46 discovered internal page paths without 4xx/5xx responses. The project estimator is now in the sitemap, and the excluded `/portal-preview` page has its own canonical plus `noindex, nofollow`.

The production canonical origin is fixed to the repository's declared `https://sihleb.co.za` origin. Non-production HTML/page requests matched by the proxy receive `X-Robots-Tag: noindex, nofollow`; static Next.js assets, `robots.txt` and `sitemap.xml` remain available. Local Host-header checks confirmed this behavior without accessing the actual test or production domains. Organization structured data now describes SihleB Digital Studio as a division of NMAS Innovations (Pty) Ltd. The homepage title is unique, and the About image has a responsive `sizes` hint.

Local checks passed: `pnpm lint`, `pnpm exec tsc --noEmit`, `pnpm test:contact` (69 tests), `pnpm build`, and `git diff --check`. No `.env` file or staging/production infrastructure was inspected. Outbound destinations were not directly probed; the homepage's client-loaded Trustindex widget made browser-generated requests to its provider and Google profile-image hosts, and some profile images were blocked by the local browser. The deployment redirect target still depends on `NEXT_PUBLIC_SITE_URL`; the local forwarded-HTTP response pointed to a local origin, so the owner must verify production/staging redirect values and ensure the ingress preserves the original `Host` header before live acceptance.

The prior content-quality recommendations remain open: `/free-website-audit` and `/web-development-johannesburg` are short indexable pages with potentially overlapping intent. They were not rewritten, removed, or redirected without owner approval and search/backlink data.

## Executive verdict: PASS WITH CONDITIONS

The local production build has a sound technical indexing baseline: its 49 sitemap entries resolve successfully, use the expected HTTPS canonical origin, and have unique titles and descriptions, a single H1, and standard social metadata. The robots and sitemap endpoints are valid, internal links tested in the local build resolve, and structured-data JSON parses.

This is not evidence that Google has crawled or indexed the live site. Production deployment settings, DNS/TLS, Google Search Console, sitemap submission, and live Googlebot behavior were not accessed. Two short, indexable resource pages also deserve an owner decision before relying on them as search landing pages.

## Scope and method

This was a local-repository and local-production-build audit only. No application or configuration files were changed, no external infrastructure or Google services were accessed, and the old website was not accessed or modified.

Reviewed route generation and metadata in `app/sitemap.ts`, `app/robots.ts`, `lib/seo.ts`, `app/[slug]/page.tsx`, `app/insights/[slug]/page.tsx`, and `app/industries/[slug]/page.tsx`; site-wide output in `app/layout.tsx`, `app/page.tsx`, `components/site-header.tsx`, and `components/site-footer.tsx`; and route/content data in `lib/site-content.ts` and `lib/seo-pages.ts`. The local built app was queried at `127.0.0.1:3210`.

The production-build type check, lint, and build had already completed successfully during this audit. Runtime checks below were run against that local build, not the live domain.

## Crawlability, sitemap, and routes

- `GET /robots.txt` returned 200. It allows the site generally, disallows backend/account-like paths, and advertises `https://sihleb.co.za/sitemap.xml`.
- `GET /sitemap.xml` returned 200 with valid sitemap XML and 49 unique HTTPS URLs on `sihleb.co.za`. The source assembles these from the root, static page metadata, insight records, and industry records, then deduplicates URLs.
- All 49 sitemap URLs returned 200 locally. Each had a canonical matching its route on `https://sihleb.co.za`; no sitemap route had a `noindex` directive.
- The sitemap routes had a title, meta description, exactly one H1, Open Graph title/description/URL, and a Twitter card. No duplicate title or description values were found across these routes.
- 48 unique internal page links were discovered while crawling sitemap pages. None returned 404 or 5xx. `/portal-preview` is the only linked page outside the sitemap; it returns 200 with `noindex, nofollow`, which is consistent with excluding a preview page from search.
- `/this-route-should-not-exist` returned 404. `/concept-work` returned a permanent 308 to `/work#concept-directions`.
- The local build redirected requests with a `www` host and requests marked as HTTP to `https://sihleb.co.za`. This verifies local Next.js configuration only; it does not verify production proxy headers or host routing.
- The generated Open Graph image endpoint and favicon returned 200. All rendered `<img>` elements on sitemap pages had a non-empty `alt` attribute; this automated check does not assess whether each alternative is meaningful.

## Metadata, structured data, and public output

- All 49 rendered sitemap pages used the expected canonical origin. No duplicate titles or descriptions were found.
- JSON-LD script blocks on those pages parsed as JSON. The rendered output includes site/organization data and page-specific service, breadcrumb, FAQ, and article markup where applicable.
- No address fields were found in rendered JSON-LD. The rendered sitemap pages did not contain the restricted contact email or street-address data.
- A source search found the restricted contact string in an unused future-contact helper only; it was absent from rendered sitemap pages. No street-address schema fields were found in the reviewed source paths.
- Syntax validation does not establish that Google will show rich results or that the structured data meets every feature-specific eligibility rule.

## Content quality and intent review

Two indexable pages in the sitemap are notably short in the locally rendered main content:

| Route | Approx. main-content characters | Observation |
|---|---:|---|
| `/free-website-audit` | 446 | A short “Website Check Status” resource page that overlaps in topic with the substantive `/website-check` tool page. |
| `/web-development-johannesburg` | 484 | Brief generic service copy for the same city as `/web-design-johannesburg`, whose content also mentions development. |

These are not duplicate-title or duplicate-description failures, and the routes return 200 with their own canonicals. However, the short copy and nearby search intent may make them weak standalone search results or create competing landing-page intent.

**Recommendation:** decide whether each route serves a distinct user need. Improve it with genuinely useful, specific information if it should remain indexable. If not, assess backlinks and Search Console data first, then consider consolidation/redirect and removal from the sitemap. Do not remove or redirect routes solely on this local audit; backlink and performance data were not available.

## Production and Google verification limits

`lib/seo.ts` defaults `SITE_URL` to `https://sihleb.co.za` and allows `NEXT_PUBLIC_SITE_URL` to override it. The local rendered output used the expected origin. The production environment value was not inspected, so production canonical and redirect behavior remains unverified.

No live DNS, TLS certificate, reverse-proxy behavior, hosting response, production robots/sitemap, Search Console property, sitemap submission, URL Inspection result, crawl/index coverage, or Googlebot rendering was checked. No claim is made that any URL is indexed or will be indexed. The status of `test.sihleb.co.za` and its separation from production were not checked.

## Commands and checks

| Check | Result |
|---|---|
| `pnpm exec tsc --noEmit` | PASS, exit 0 (run earlier during this audit) |
| `pnpm lint` | PASS, exit 0 (run earlier during this audit) |
| `pnpm build` | PASS, exit 0 (run earlier during this audit; local runtime checks used the resulting build) |
| `git diff --check` | PASS, exit 0 |
| Local GET of `/robots.txt` and `/sitemap.xml` | PASS, both 200 |
| Local crawl of all 49 sitemap URLs | PASS, all 200; canonical and metadata checks passed |
| Local internal-link check | PASS, no tested internal 404/5xx |
| Rendered JSON-LD parse | PASS, no invalid JSON-LD found |
| Structured address and restricted-contact output scan | PASS, neither found in rendered sitemap pages |
| Local redirect and not-found checks | PASS: canonical host/HTTPS redirects 308; unknown route 404 |

## Outstanding items, ranked

1. **Medium — thin/overlapping indexable content:** review `/free-website-audit` and `/web-development-johannesburg` using actual business intent and, when available, backlink/Search Console data. Improve or consolidate deliberately.
2. **Required before claiming production readiness — deployment/Search Console verification:** confirm the deployed `NEXT_PUBLIC_SITE_URL`, production canonical/redirect behavior, robots and sitemap responses, and verify the site and representative URLs in Search Console. These checks were outside this local-only audit.
3. **Unverified — live indexing:** indexing status, crawl errors, and Google-selected canonicals cannot be determined from local source or build output.

## Recommended next step

Treat the local technical setup as ready for production verification, not as proof of indexing. Resolve the two content decisions, then have the site owner or authorized operator verify the deployed domain and sitemap in Search Console and inspect representative pages before assessing live indexing readiness.
