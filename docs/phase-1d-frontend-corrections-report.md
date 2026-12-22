# Phase 1D - Frontend Corrections and Final Verification

## Summary

The authorised frontend corrections were implemented and verified locally. The remaining items are owner/content decisions rather than automated technical defects.

## Corrections completed

### 1. Street-address removal

- Removed the public registered-address paragraph from the privacy-policy source.
- No public street-address value or address label remains in the website source files checked.
- Rendered privacy-policy HTML returned no match for the former street-address terms.
- The approved legal identity remains present in the footer:
  - “SihleB Digital Studio, a division of NMAS INNOVATIONS (Pty) Ltd (Reg. No. 2023/727067/07)”

### 2. Header and footer logo

- Selected `public/images/sihleb-about-logo.jpeg` as the approved full SihleB brand logo.
- It is used in both the header and footer through `/images/sihleb-about-logo.jpeg`.
- Removed the image filter and preserved the asset's square contained proportions.
- No remaining `/sihleb-brand-logo.png` references were found.
- Browser checks confirmed that the logo loaded in the header and footer at desktop, tablet and mobile sizes.
- The Apple-logo asset was not used as a substitute for the full brand logo.

### 3. Accessibility

- Added a visible-on-focus skip link as the first meaningful focusable element.
- Added a shared `#main-content` target through the root layout.
- Keyboard verification confirmed the first Tab focus moves to “Skip to main content”; activating it moves focus to `#main-content`.
- Removed the external WhatsApp icon dependency and implemented the icon as a local inline SVG.
- Form border values were strengthened to `#6B7A8C` / `#64748B` against white.
- Added explicit hover, focus, disabled and invalid visual states using the approved navy, cobalt, slate and white palette.
- This is an implementation-level accessibility check, not a formal WCAG 2.2 AA audit.

### 4. Tablet footer overflow

- Added a tablet-specific footer layout for 761–920px widths.
- Browser testing at 1440 × 900, 768 × 1024 and 390 × 844 found no unwanted horizontal scrolling.
- The tested home, about, services, work, pricing, Express, contact, Insights, privacy-policy and portal-preview routes had no broken local images.

### 5. Robots, preview and routes

- Removed the stale `/client-support/` disallow rule from `robots.txt`.
- `/portal-preview` remains discoverable to crawlers and retains route metadata `noindex, nofollow`.
- `/portal-preview` is absent from `sitemap.xml`.
- `/portal-preview` clearly describes itself as a preview and its request controls are disabled.
- Unknown slugs return genuine 404 responses.
- Valid dynamic service-area and resource routes remain accessible.
- Unknown slugs receive noindex/no-follow metadata.
- The sitemap contains valid indexable routes and published local Insight articles only.
- `/portal-preview` is not in the sitemap.

### 6. Policy wording correction

- Narrowly corrected the Cookie Policy to describe the actual implementation:
  - No analytics consent storage is implemented.
  - No Google Analytics script or analytics cookies are implemented.
  - No live Turnstile implementation is present.
  - No cookie settings button or consent banner is present.
- The policy preview notice continues to distinguish preview limitations from production functionality.

### 7. Portfolio verification

Added the approved destinations to the matching project records and external-link behaviour:

| Project | Destination |
|---|---|
| SPOT Inverter Repairs | https://spotinverterrepairs.co.za/ |
| Travel Class SA | https://travelclasssa.com/ |
| Eclipse Power Energy | https://eclipsepower.co.za/ |
| Lolly Beauty Bar | https://lollybeautybar.co.za/ |
| Armstrong SVT | https://armstrongsvt.co.za/ |
| Siko Mining Services | https://sikomining.co.za/ |
| NMAS Innovations | https://nmas.co.za/ |

- Portfolio cards open destinations in a new tab with `noopener noreferrer`.
- Concept projects remain labelled as concept directions and are not described as commissioned work.

## Files changed

- `app/layout.tsx` - added the skip link and shared main-content target.
- `app/not-found.tsx` - added a branded genuine 404 page.
- `app/globals.css` - corrected logo presentation, skip-link styling, control contrast, and tablet footer layout.
- `app/[slug]/page.tsx` - added noindex metadata for unknown slugs.
- `app/robots.ts` - removed the stale `/client-support/` disallow.
- `components/site-header.tsx` - corrected the header logo asset.
- `components/site-footer.tsx` - corrected the footer logo asset.
- `components/floating-whatsapp.tsx` - replaced the external raw image with an inline local SVG.
- `components/project-showcase.tsx` - added portfolio destination links and accessible labels.
- `components/marketing-pages.tsx` - removed the privacy-policy address and corrected Cookie Policy implementation wording.
- `lib/site-content.ts` - added the seven approved project destinations.
- `docs/phase-1d-frontend-corrections-report.md` - added this final verification report.

## SEO and route verification

- Production build generated 38 static/dynamic pages successfully.
- Root, about, privacy, work, portal preview, Insights index and published Insight routes returned HTTP 200.
- An intentionally unknown slug returned HTTP 404.
- `/robots.txt` exposes only the genuine private/internal rules and the sitemap URL.
- `/portal-preview` exposes `noindex, nofollow`.
- `/sitemap.xml` contains valid indexable routes and published local Insight articles, and excludes `/portal-preview`.
- Canonical metadata and structured data remained intact.

## Insights verification

The actual local data contains four published Insight articles:

1. `technical-seo-foundations-and-growth`
2. `website-launch-timeline`
3. `custom-build-or-template`
4. `website-cost-south-africa`

These articles are included in the sitemap and render successfully.

## Delivery timeline

Unresolved owner decision:

- Homepage, FAQ, About/Services, Terms and the local launch-timeline article currently state 3–5 days.
- The audit brief and earlier approved business information referenced 7–14 days.
- The 3–5-day statements were preserved and no timeline was silently changed.
- Relevant locations include `app/page.tsx`, `components/marketing-pages.tsx`, `lib/site-content.ts` and terms copy.
- The owner must confirm the authoritative delivery promise before these statements are aligned.

## Payment information

- EFT, Ozow and PayFast are still not represented in the website content.
- The Express page describes once-off and monthly payment choices but does not publish EFT/Ozow/PayFast instructions.
- No unsupported payment instructions or charges were added.
- Recommended owner-approved location: the pricing page or Express terms/payment section.

## PAIA documentation

- No standalone PAIA manual or notice route was found or added.
- POPIA/privacy-policy content is present, but it is separate from a PAIA route and should not be treated as a PAIA manual.
- Owner/legal review is required before publication of PAIA information.

## Cookie policy

The policy wording was narrowed to the verified implementation. The implementation does not currently add tracking or consent tooling. If the owner intends to publish the website with analytics, consent controls or Cloudflare Turnstile, legal/commercial review is required before adding those features and expanding the policy.

## Technical verification

| Check | Result |
|---|---|
| TypeScript `pnpm exec tsc --noEmit` | Passed |
| ESLint `pnpm lint` | Passed; raw WhatsApp `<img>` warning resolved |
| `git diff --check` | Passed |
| Complete `pnpm build` | Passed |
| Local production server | Started successfully |
| Route smoke tests | Valid routes 200; unknown route 404 |
| Local logo load | Loaded successfully |
| Horizontal overflow | None detected at 1440 × 900, 768 × 1024 or 390 × 844 |
| Broken local images | None detected across ten public routes at three viewports |
| Skip navigation keyboard test | Passed |

Browser route testing used the local production server. It did not submit real form data or change external WhatsApp state.

## Remaining limitations

- Formal WCAG 2.2 AA conformance has not been claimed or performed.
- External hosting, DNS and production configuration were not inspected.
- Enquiry forms remain WhatsApp-draft previews and do not send email or store submissions.
- No formal visual sign-off is included until owner approval.

## Operational boundaries

- No backend, Coolify, production infrastructure, Cloudflare, database, DNS, deployment or secret work was performed.
- No dependencies were upgraded or added.
- No commits or deployments were created.

## Recommendation

**NOT READY FOR FRONTEND APPROVAL** until the owner resolves:

1. Authoritative delivery timeline: 3–5 days or 7–14 days.
2. Approved payment methods and SADC/international payment wording.
3. Whether/how PAIA documentation should be represented.
