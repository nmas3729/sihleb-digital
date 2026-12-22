# SihleB Digital Studio — Full Local Website Audit

## Phase 1C: Frontend audit and readiness assessment

## A. Executive summary

The local frontend installs, type-checks, lints, builds, and serves successfully. The application is a Next.js App Router site with locally stored page and article content; the tested routes and local production server behaved as expected. The approved navy, cobalt, azure, slate, and white palette is present, and no active V0 or Vercel runtime integration was found.

The frontend is **not yet ready for backend integration sign-off without decisions and frontend follow-up**. The header and footer logo URL returns 404, publication of a registered street address needs approval, and several business/legal content requirements need confirmation. Accessibility and configuration findings are also recorded below. This is a local audit only; it is not a deployment or production-readiness sign-off.

No application fixes, dependency changes, deployments, or backend work were performed during this audit. The worktree already contained extensive uncommitted changes before the audit began; those were left untouched. This report is the only audit deliverable added.

## B. Scope and limits

- Inspected and tested the repository at `/home/mzoxolob/WebProjects/sihleb-digital` only.
- Did not access the live website, production services, databases, DNS, Coolify, Cloudflare, or production secrets.
- Tested form validation and WhatsApp-draft generation using synthetic data. The browser's `window.open` was stubbed during form tests; no WhatsApp message, email, or submission was sent or stored.
- Did not run Lighthouse, WebPageTest, a formal WCAG conformance audit, external link availability checks, or production integration tests. No performance score is claimed.
- Responsive viewport checks were run, but fresh current-state screenshot exports are not included. The earlier saved session captures predate the final local content changes and should not be treated as current evidence.
- Results describe the current local source and its local production build; they do not prove that any external service or production deployment is healthy.

## C. Repository and technology

| Area | Finding |
|---|---|
| Framework | Next.js 16.5.3, App Router |
| UI runtime | React and React DOM 19.3.1 |
| Runtime/tooling | Node.js 26.14.0; pnpm 12.25.1 |
| Content | Local page data and four full Insights articles; no hosted CMS required |
| Assets | Stored under `public/`; portfolio images use Next.js image optimization |
| Fonts | Geist Sans and Geist Mono through `next/font` |
| Package manager | `pnpm` is declared in `package.json`; pnpm lockfile is present. `package-lock.json` is deleted in the pre-existing working-tree changes. |
| Available scripts | `dev`, `build`, `start`, `lint`; no application test script is configured |
| Environment variables | `NEXT_PUBLIC_SITE_URL` is used for canonical, metadata, redirect, and sitemap origins; default is `https://sihleb.co.za`. No `.env` example was found. |
| Content routing | Static slug pages plus local Insights slugs; `/contact` is dynamic because it reads query/search parameters |

The site includes a generated sitemap, robots route, Open Graph image route, and favicon. The repository has both [next.config.mjs](../next.config.mjs) and [next.config.ts](../next.config.ts); the build reports that it uses the MJS file, while the TypeScript config appears stale and is not the active build configuration.

## D. Route inventory and HTTP checks

The production build generated 38 route entries, including framework/internal and generated asset routes. Thirty indexable HTML pages were prerendered; `/contact` was separately tested as a dynamic route. The sitemap contains 31 indexable URLs. All user-facing paths below returned HTTP 200 on the local production server unless noted.

| Route | Result / content |
|---|---|
| `/` | 200 — Home |
| `/about` | 200 — About Us |
| `/services` | 200 — Services |
| `/work` | 200 — Client work and concepts |
| `/pricing` | 200 — Packages and terms |
| `/express` | 200 — Express offer and enquiry form |
| `/insights` | 200 — Insights index |
| `/insights/custom-build-or-template` | 200 — Article |
| `/insights/technical-seo-foundations-and-growth` | 200 — Article |
| `/insights/website-cost-south-africa` | 200 — Article |
| `/insights/website-launch-timeline` | 200 — Article |
| `/contact` | 200 — Dynamic contact form |
| `/portal-preview` | 200 — Client Support preview; `noindex,nofollow` |
| `/faq` | 200 — Frequently asked questions |
| `/privacy-policy` | 200 — Privacy policy |
| `/terms` | 200 — Terms |
| `/cookie-policy` | 200 — Cookie policy |
| `/custom-software-south-africa` | 200 — Service page |
| `/ecommerce-website-design-south-africa` | 200 — Service page |
| `/seo-web-design` | 200 — Service page |
| `/web-development-johannesburg` | 200 — Service page |
| `/free-website-audit` | 200 — Service/resource page |
| `/website-hosting-south-africa` | 200 — Service page |
| `/website-maintenance` | 200 — Service page |
| `/web-design-south-africa` | 200 — Service-area page |
| `/web-design-bloemfontein` | 200 — Service-area page |
| `/web-design-cape-town` | 200 — Service-area page |
| `/web-design-durban` | 200 — Service-area page |
| `/web-design-ekurhuleni` | 200 — Service-area page |
| `/web-design-gqeberha` | 200 — Service-area page |
| `/web-design-johannesburg` | 200 — Service-area page |
| `/web-design-pretoria` | 200 — Service-area page |
| `/sitemap.xml` | 200 — 31 URLs; no indexable route omitted |
| `/robots.txt` | 200 — Rules and sitemap URL returned |
| Unknown route | 404 — expected |
| `/concept-work` | 308 — redirects to `/work#concept-directions` |

Generated framework routes such as `/_not-found`, `/_global-error`, `/favicon.ico`, and `/opengraph-image` were also present in the build output. The local redirect configuration redirects forwarded HTTP and `www` host requests to the configured canonical origin. These were tested as local request conditions only, not against an external host.

## E. Brand, content, and commercial terms

### Brand

- The source styles use Deep Midnight Navy `#061830`, Royal Cobalt Blue `#0052B4`, Electric Azure Blue `#0088FF`, Slate Charcoal `#2C3A4B`, and white `#FFFFFF`. No old teal/turquoise brand color was found in active site styling.
- The specified logo gradient is represented in the existing branding styles/assets.
- Sample contrast calculations: white on navy 17.78:1; cobalt on white 7.33:1; azure on navy 5.05:1; azure on white 3.52:1. The input border at its current opacity on white is approximately 1.68:1, below the 3:1 non-text contrast reference.
- Navigation and footer labels currently say “About Us.” Legal links for Privacy, Terms, and Cookie policy are visible in the footer.
- **Broken asset:** the header and footer both reference `/sihleb-brand-logo.png`, which is not present in `public/`. The URL and Next image-optimizer request return 404. The repository does contain `public/images/sihleb-about-logo.jpeg` and `public/images/sihleb-apple-logo.png`; the former is not currently referenced by the header/footer. Confirm the intended header/footer asset before changing it. The About page's apple logo asset is present locally.

### Content and commercial information

- The pricing shown in the site matches the inspected package amounts: R7,700; R13,700; R18,500; and R32,000+. Hosting, email, domain renewal, and support terms are present. No pricing changes were made.
- The Express page presents a landing-page offer, its price/payment choices, delivery window, revision limit, and scope. The related custom/template article uses “one-page website” wording for Express; confirm that terminology against the approved offer label.
- The homepage and Terms currently state a **3–5 day** general eligible-project timeline, matching the earlier direct instruction to make that change. The supplied audit acceptance brief states **7–14 days**, and the local Insight article “Why a Website Launch Takes 7–14 Days (and What Can Delay It)” still uses that window. This is an internal content conflict; neither value was changed during this audit.
- The audit brief calls for EFT, Ozow, and PayFast information and accurate SADC payment information. These payment methods/details were not found in current website content. No payment claims were invented.
- The About page's process wording uses a six-part sequence (conversation, direction, first impression, build, handover, long-term support), rather than the brief's Discovery, Design, Development, Launch terminology. Confirm whether the public process should be normalized.
- Geographic content describes remote work across South Africa and clarifies that regional pages do not imply offices or branches. No conflicting office-location claim was identified.
- The privacy policy contains a registered street address. It is intentionally not reproduced here. Confirm that it is an approved public business address before publication.
- The footer contains Privacy, Terms, and Cookie policy links. No separate PAIA manual/notice route or footer link was found. The earlier request used “POIA”; confirm whether a standalone PAIA manual or another document was intended. The Privacy policy's POPIA-rights section is not itself a PAIA manual.
- The homepage states that no published reviews are currently available; no testimonials were fabricated.
- README text is stale: it says Insights and testimonial lists are empty and that article bodies are absent, while the repository now contains four local Insights articles.

## F. Frontend functionality

| Test | Result |
|---|---|
| Desktop navigation | Visible and navigable; footer/internal links resolve |
| Mobile navigation | Toggle opens; Escape closes and returns focus to the toggle; selecting a link navigates and closes the menu |
| Logo link | Header/footer logo anchors target `/`; image itself is broken as described above |
| Internal links | 31 internal link paths checked; no broken destinations or unresolved same-page anchors found |
| Portfolio links | Project cards are not links. No client-project destination URLs are represented in `LocalProject`; external portfolio-link destinations therefore could not be tested |
| Service enquiry CTAs | Route into Contact with service query selection |
| Pricing CTAs | Package selection is carried into Contact |
| Contact form | Empty form fails native validation; synthetic valid values create a WhatsApp draft with service/package context, announce the handoff, and reset the form |
| Express form | Empty form fails native validation; synthetic valid values create a WhatsApp draft including selected payment/layout/readiness details, announce the handoff, and reset |
| WhatsApp | Local URL/draft generation verified; no external WhatsApp page or message was opened/sent |
| Client Support preview | Clearly marked preview-only; explicitly says requests, sign-in, and file sharing are unavailable and no data is sent or saved; submission buttons are disabled |
| Interactive disclosures | FAQ and preview UI render; no backend behavior was introduced |

The WhatsApp icon in the floating control is loaded from an external SVG host. This is an external runtime asset dependency; it was not fetched independently as part of this local-only audit.

## G. Responsive and visual checks

Representative pages were checked at 1440×900, 768×1024, and 390×844 CSS-pixel viewport sizes. Header navigation changes to the mobile toggle at mobile widths; form fields remain usable; project imagery uses responsive `next/image` sizes; and the floating WhatsApp control remains inside the viewport. CSS includes safe-area insets for the floating control.

- No horizontal overflow was found at 390px or desktop width.
- At 768px, a **one-CSS-pixel horizontal overflow** was measured at the footer: the final legal navigation edge reached x=754 while the document client width was 753. This appears limited to the footer and is not visible at the tested 390px width.
- NMAS Innovations' desktop and mobile portfolio image files both returned 200 from the local production server; both optimized images loaded in the browser after the project card was brought into view. The earlier browser observation of failed lazy images was not reproducible against the production build.
- The header/footer logo failure is reproducible and is not a responsive-only issue.
- Existing session screenshot files predate the final local content changes and are not included as current-state screenshots in this report. A fresh, reliably sized screenshot export remains outstanding.

## H. SEO and discoverability

- Across 30 prerendered indexable HTML pages, titles, descriptions, canonical URLs, Open Graph tags, and Twitter metadata were present; no duplicate titles were found. `/contact` metadata was separately checked.
- Each checked indexable page had one H1. JSON-LD parsed without malformed data in the inspected rendered pages.
- Sitemap returned 31 URLs and omitted no indexable route. `/portal-preview` is omitted and carries `noindex,nofollow`.
- Rendered HTML did not expose the internal enquiry-recipient address.
- `robots.txt` allows `/` and disallows admin/API/account-style paths, but disallows `/client-support/` rather than the actual preview route `/portal-preview`. The preview is currently protected from indexing by its own `noindex,nofollow`, so this does not make it indexable; the stale rule should still be corrected or removed after route policy is confirmed.
- Redirect/canonical behavior and an unknown-route 404 were tested locally. No external indexing or search-performance result is claimed.

## I. Accessibility

Positive findings:

- Semantic `header`, `nav`, `main`, `footer`, headings, form labels, and image alt text are present on inspected pages.
- Native required-field validation works in both enquiry forms.
- Keyboard operation of the mobile menu and its focus restoration were verified.
- Visible focus styles exist for primary buttons, navigation links, and the floating WhatsApp control.
- Reduced-motion CSS is present.

Findings:

- No skip-to-main-content link was found. Keyboard users must tab through the header navigation on each page; add a bypass link to meet expected WCAG 2.4.1 behavior.
- Input borders at the current opacity have approximately 1.68:1 contrast against white, below the 3:1 non-text contrast reference. Review field boundary and focus contrast.
- The `body` uses `suppressHydrationWarning`. The reported mismatch showed browser-extension attributes injected on `<body>`, which is consistent with extension interference; no application-generated mismatch was established in this audit. Keep the suppression scoped and verify in a clean browser so it does not conceal an app-level body attribute mismatch.
- A formal screen-reader, automated accessibility, or full WCAG audit was not performed. No conformance claim is made.

## J. Performance and assets

- `next/image` is used for the logo and project imagery, with responsive sizes and lazy loading for below-the-fold content.
- Portfolio WebP assets were present locally; both NMAS optimized requests returned 200 and rendered correctly when loaded. The largest identified assets were the Spot Inverter desktop/mobile PNGs (approximately 672 KB and 268 KB).
- The missing `/sihleb-brand-logo.png` is the primary observed asset failure.
- [floating-whatsapp.tsx](../components/floating-whatsapp.tsx) produces the sole lint warning: a raw `<img>` is used for the third-party WhatsApp SVG instead of the Next image component. This is both a lint/optimization concern and an external-asset availability dependency.
- The browser emitted a preload warning for a CSS chunk. No performance score or production latency benchmark was run.
- Several unused starter/template assets remain (`next.svg`, `file.svg`, `globe.svg`, `window.svg`, and placeholder images). They did not prevent the build; assess cleanup separately.

## K. Security, dependencies, and deployment configuration

- The active application has no V0 CMS, Vercel Analytics/Speed Insights, Vercel Blob, or other Vercel runtime integration. No V0/Vercel deployment service is required to build or serve the site. Search matches in generated/lockfile content were not active integrations.
- Standard local production build and `next start` work. No backend services, authentication, database, mail delivery, or storage were introduced.
- [next.config.mjs](../next.config.mjs) sets `X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`, and a restrictive `Permissions-Policy`. No Content Security Policy was found. This is a hardening recommendation, not evidence of an exploitable vulnerability.
- No Dockerfile, Compose file, Coolify-specific configuration, health-check route, or `.env` example was found. Self-hosting deployment and health monitoring are therefore not verified/configured by this repository audit.
- `pnpm audit` reported 33 advisories in the complete dependency graph: 1 critical, 4 high, 24 moderate, and 4 low. The reported affected packages include `cross-spawn`, `zod`, `body-parser`, `hono`, `@hono/node-server`, `qs`, `postcss-selector-parser`, and `minimatch`. `pnpm audit --prod` reported no known production dependency vulnerabilities. No dependencies were updated.
- `pnpm outdated` reported available updates (non-zero exit); no updates were applied.
- Some installed UI/helper dependencies appear to be used only by an inactive button/helper component, rather than active page rendering. Confirm before a separate dependency cleanup; none were removed during this audit.
- The package metadata identifies the project and pnpm. The repository still has both `next.config.mjs` and `next.config.ts`, with only the former selected by the build.

## L. Prioritized issue register and recommendation

| Priority | Finding / evidence | Impact and recommended decision |
|---|---|---|
| High | Header and footer request missing `/sihleb-brand-logo.png`; local source and image optimizer return 404. | The primary brand image is absent. Confirm which existing approved logo asset should be used, then update both references and verify contrast/blending. |
| High — approval needed | Privacy policy contains a registered street address. | Confirm it is an approved public business address. The value is redacted from this report. |
| High — approval needed | Homepage/Terms say 3–5 days, while the audit brief and local launch-timeline article say 7–14 days. | Confirm the authoritative delivery-time promise, then align the article and site copy. |
| Medium — approval needed | No standalone PAIA manual/notice was found; footer has Privacy, Terms, and Cookie policy only. | Confirm whether “POIA” meant a PAIA manual or another legal document, and whether it must be a separate footer link. |
| Medium — content needed | EFT/Ozow/PayFast and SADC payment information required by the audit brief were not found. | Supply approved payment options and regional payment wording before adding any claims. |
| Medium | Portfolio cards are non-interactive and project records have no destination URLs. | If external client portfolio destinations are expected, provide approved URLs and confirm whether cards should link out. No destinations were fabricated. |
| Medium — approval needed | The public process wording differs from the requested Discovery/Design/Development/Launch sequence. | Confirm the canonical wording before aligning the About page. |
| Medium | No skip link; form field borders are approximately 1.68:1 contrast. | Add a skip-to-main link and review input boundary/focus contrast in a separately approved accessibility pass. |
| Medium | Cookie policy describes cookie-setting controls, but the footer does not expose a settings control and no consent controls were found. | Reconcile the policy with actual preview functionality before making the policy live. |
| Medium | `robots.txt` has a stale `/client-support/` disallow while the preview route is `/portal-preview`. | Correct the stale path or remove it after confirming intended crawler policy. Existing route-level noindex is working. |
| Low | One-pixel footer overflow at the 768px tablet viewport. | Inspect footer grid sizing; no overflow was measured at 390px or desktop. |
| Low | `README.md` says there are no article bodies, despite four local Insights articles. | Update documentation in a later approved documentation pass. |
| Low | `next.config.ts` duplicates the active `next.config.mjs`; build uses the MJS file. | Consolidate configuration after confirming no ignored/local workflow depends on the TypeScript file. |
| Low | Third-party WhatsApp SVG and raw `<img>` generate an external asset dependency and lint warning. | Consider a locally stored approved icon and `next/image`/inline asset in a separate approved change. |
| Low | Dependency audit has development-graph advisories, including one critical; production-only audit is clean. | Review advisory paths and safe compatible updates before a later dependency-maintenance task. No updates were made here. |
| Low | No repository-level container/deployment recipe or health-check endpoint. | Decide self-hosting packaging and health-check requirements in a separate deployment phase. |

### Technical verification summary

| Check | Result |
|---|---|
| `pnpm install --frozen-lockfile` | Passed |
| `pnpm exec tsc --noEmit` | Passed |
| `pnpm lint` | Passed with one `<img>` optimization warning in [floating-whatsapp.tsx](../components/floating-whatsapp.tsx) |
| `pnpm build` | Passed; Next.js generated 38 route entries |
| Local production server | Started successfully on a spare local port; main routes, `/contact`, `/portal-preview`, sitemap, and robots returned 200 |
| Portfolio asset checks | NMAS source and optimized desktop/mobile images returned 200 and loaded in browser |
| Logo asset check | Failed as expected: `/sihleb-brand-logo.png` returns 404 |
| `pnpm audit` | 33 total-graph advisories; production-only audit clean |
| `pnpm outdated` | Updates available; no changes made |
| External integrations / delivery | Not sent or verified; no production access |

### Readiness recommendation

The local frontend is technically buildable and the tested page/form journeys work in preview mode. **Hold backend integration sign-off** until the broken logo is resolved and the address, delivery timeline, payment, legal-document, cookie-policy, and portfolio-link questions above are decided. The accessibility and configuration findings should be included in the next approved frontend-remediation scope. This report does not authorize or begin that work.
