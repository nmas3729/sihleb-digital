# Final Homepage and AEO Changes Review

**Review scope:** `app/page.tsx` and `public/llms.txt` only. This is a local source review; no files outside this report were changed.

## Git Baseline

- Branch: `main`.
- HEAD: `26b4ba4` — `feat(contact): improve enquiry validation and success feedback`.
- Local `origin/main` remains at `03929c0`; the branch is one commit ahead.
- The working tree contains exactly two outstanding paths: modified `app/page.tsx` and untracked `public/llms.txt`. Nothing is staged.

The repository status confirms the earlier Phase 2.2 commit remains local and intact. This audit did not stage, commit, push, or deploy anything.

## Homepage Change

The complete `app/page.tsx` diff changes only the punctuation in the hero H1:

- Before: “Your Website Should Make You Money—Not Just Look Pretty.”
- Current: “Your Website Should Make You Money, Not Just Look Pretty.”

The wording retains the same commercial positioning, but the current comma version does **not** exactly match the specified approved headline with an em dash. This is an owner copy decision before any push; no rewrite is proposed here.

No functionality, CTA, internal link, pricing, package term, inclusion, or delivery timeline changed in this file. The homepage retains the standard eligible-project estimate of 3–5 days with the existing conditions. The Express page retains its 1–2 day delivery statement and existing payment terms. The existing homepage links to `/contact`, `/work`, `/pricing`, `/services`, and `/industries` remain unchanged and correspond to local routes.

The changed headline introduces no public email address or street address. The full diff contains no other content change to assess for conflicting or unsupported claims.

## `llms.txt` Review

`public/llms.txt` identifies SihleB Digital Studio and describes web design/development, online stores, web applications, hosting, and support. It states the studio is based in Gauteng and serves businesses remotely nationwide. Those claims align with existing homepage, About, and service content. It also says project scope and terms are confirmed per enquiry and avoids guarantees about rankings, AI recommendations, enquiries, or sales.

It links only to these six relevant public routes:

- `https://sihleb.co.za/`
- `https://sihleb.co.za/work`
- `https://sihleb.co.za/services`
- `https://sihleb.co.za/about`
- `https://sihleb.co.za/contact`
- `https://sihleb.co.za/faq`

Each path exists in the local route/page configuration and is included through the sitemap’s static page metadata set. The host matches the source default canonical origin. `lib/env.ts` permits a runtime site URL override; because environment files and deployed configuration were not inspected, the active production canonical host is not independently verified.

The file contains no prices, delivery timelines, email address, street address, private information, infrastructure detail, or unsupported credentials/results. Its Markdown title, short summary, grouped link list, and factual notes are suitable for an AI-oriented discovery resource. It is a static public file; the robots route does not explicitly advertise it, which is not required for the file to be reachable at `/llms.txt`.

The local About page and Organization schema identify SihleB Digital Studio as a division of NMAS Innovations (Pty) Ltd. `llms.txt` neither mentions nor contradicts that relationship, but it does not explicitly distinguish the two organizations. Whether to add a concise relationship statement is an owner decision; no wording has been invented in this review.

## SEO Consistency

- `lib/seo.ts` defines canonical URLs from `SITE_URL`, and `app/layout.tsx` supplies `metadataBase` and the root canonical.
- Static/dynamic page metadata uses `createPageMetadata`; Industry, Insights, and Website Check pages have page-specific metadata/canonicals. The Client Support preview is explicitly noindex.
- `app/sitemap.ts` derives static URLs from `staticPageMetadata` and adds the Website Check, industry index/detail, and insight article URLs, deduplicating the result.
- `app/robots.ts` allows the site by default, disallows selected private/API paths, and advertises `/sitemap.xml`.
- No AEO-related change was found in existing page metadata, JSON-LD, sitemap, or robots source as part of these two local changes.

The root Organization/WebSite JSON-LD and other existing structured data remain unchanged. No logo or `sameAs` URLs were supplied, so none were added. The general `/faq` page’s visible FAQ entries and FAQPage JSON-LD come from the same data array. Other visible FAQs, including the homepage, Website Check, and service-area pages, do not have FAQPage JSON-LD; this review does not recommend adding it without a separate decision.

Robots source contains only a wildcard user-agent policy, with allow/disallow paths; it has no AI-crawler-specific groups. AI crawlers honoring robots inherit the wildcard policy. The owner’s intended allow/block policy is unknown, and robots rules do not enforce access. No bot policy was changed.

## Assessment and Minimal Plan

1. Decide whether the homepage should use the exact em-dash headline or retain the comma version. If approved, the only copy file involved is `app/page.tsx`.
2. Decide whether `llms.txt` should explicitly state the documented SihleB/NMAS relationship. If approved, only `public/llms.txt` needs copy review.
3. Keep the current schema, canonical, sitemap, and robots implementation unchanged for this slice. No logo or profile URLs were provided, and no AI bot policy was specified.
4. If approved, `app/page.tsx` and `public/llms.txt` are suitable for a separate, narrowly scoped content/AEO commit. The homepage punctuation choice should be resolved before including it.

## Verification Limits

This audit used local source and Git state only. It did not inspect `.env` files, read secrets, contact external services, access Coolify, or test a live deployment. No tests or build were run because no application code was changed. No deployment, commit, or push occurred.
