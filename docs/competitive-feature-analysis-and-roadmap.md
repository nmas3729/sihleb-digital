# SihleB Digital Studio — Competitive Feature Analysis and Roadmap

**Prepared:** 22 December 2026
**Scope:** Local repository and publicly observable competitor website only. Analysis and planning; no application implementation.

## Executive recommendation

Prioritise **Phase 1: Lead-generation foundation**, starting with a safe, narrowly scoped website check and an explicit, reliable consultation handoff. The highest risk is not the front-end scorecard; it is safely fetching visitor-supplied URLs from a server. Do not expose a server-side URL fetcher until SSRF protections, egress controls, rate limiting, data handling and the production hosting model have been approved.

The current site already has published packages, service pages, WhatsApp-draft forms, consent-gated GA4, an initial set of portfolio-backed industry pages and a static support-page preview. Reuse those foundations rather than replacing them with a new site, payment model or tracking system. Keep all current SihleB prices and terms unchanged. New estimates must remain indicative, and a WhatsApp draft must not be presented as a received enquiry.

No features were implemented in this phase. The existing worktree changes, including the previously uncommitted GA4 and SEO work, were preserved.

## 1. Local project and architecture audit

### Application and user journey

| Area | Local finding |
|---|---|
| Framework | Next.js 16.5.3 App Router, React 19, TypeScript 5.7.3 and pnpm 12.25.1. The root layout mounts shared navigation, footer, floating WhatsApp, consent UI and global structured data. |
| Routes | Most marketing/resource pages use `app/[slug]/page.tsx` with static metadata and local content. Insights and industry details use nested routes. The sitemap is generated from local data and metadata. |
| Shared UI/design | Shared marketing-page components, page intro/CTA, breadcrumbs, JSON-LD, forms and project showcase. CSS uses the approved navy, cobalt, azure, slate and white palette. No separate design-system package or CMS is present. |
| Services and pricing | Website design/redesign, development, e-commerce, hosting, maintenance, business email, technical SEO and custom software are described. Existing packages and renewal terms are published on `/pricing`; `SihleB Express` is a separate fixed-layout offer. |
| Contact and WhatsApp | Contact and Express forms validate in the browser and prepare a prefilled WhatsApp draft with the visitor's details. The visitor still has to review and press Send in WhatsApp. The forms do not submit to an application backend, send email or store a lead. |
| Website check | `/free-website-audit` is currently an informational resource page, not an audit form or analysis tool. It does not produce a score or report. |
| Industry content | Six industry pages already exist: solar/energy, travel/tourism, manufacturing, mining services, beauty/wellness and technology/ICT. They are linked to existing portfolio previews; NMAS Innovations is explicitly internal. Current generic concept work is labelled concept work, not client work. |
| Insights | Four locally stored articles cover technical SEO vs ongoing search growth, website launch timing, custom vs template and website cost. There is no hosted CMS. |
| Client Support | `/portal-preview` is `noindex,nofollow`. Its request, sign-in and file-sharing controls are disabled; it explicitly says nothing is sent or saved. There is no client portal or authentication flow. |

### Backend, dependencies and commands

- `package.json` contains Next.js, React, UI packages and `@next/third-parties` for GA4. It does not declare Redis/Upstash, PostgreSQL, an ORM, authentication, Resend, Turnstile or a PageSpeed client.
- No `.env*` files were found in the repository. `NEXT_PUBLIC_SITE_URL` has a source default; this does not verify any production setting.
- The only contact-backend preparation found is an unused future recipient constant in [`lib/future-contact-form.ts`](../lib/future-contact-form.ts). There are no application API routes, server actions, database clients or auth providers in the inspected source.
- Available package scripts are `dev`, `build`, `start` and `lint`; there is no application test script. `pnpm exec tsc --noEmit` is also an available direct type-check command.
- `next.config.mjs` defines canonical-host/HTTPS redirects and standard response headers. No deployment, DNS, Cloudflare or Coolify configuration was inspected.

### Files inspected

The review covered [`AGENTS.md`](../AGENTS.md), [`package.json`](../package.json), [`app/layout.tsx`](../app/layout.tsx), [`app/globals.css`](../app/globals.css), [`app/[slug]/page.tsx`](../app/%5Bslug%5D/page.tsx), [`app/sitemap.ts`](../app/sitemap.ts), [`app/robots.ts`](../app/robots.ts), [`next.config.mjs`](../next.config.mjs), [`next.config.ts`](../next.config.ts), [`lib/seo.ts`](../lib/seo.ts), [`lib/seo-pages.ts`](../lib/seo-pages.ts), [`lib/site-content.ts`](../lib/site-content.ts), [`lib/analytics.ts`](../lib/analytics.ts), [`lib/whatsapp.ts`](../lib/whatsapp.ts), [`components/analytics-consent.tsx`](../components/analytics-consent.tsx), [`components/marketing-pages.tsx`](../components/marketing-pages.tsx), [`components/enquiry-form.tsx`](../components/enquiry-form.tsx), [`components/express-enquiry-form.tsx`](../components/express-enquiry-form.tsx), [`components/site-header.tsx`](../components/site-header.tsx), [`components/site-footer.tsx`](../components/site-footer.tsx), [`components/portal-preview.tsx`](../components/portal-preview.tsx), [`lib/future-contact-form.ts`](../lib/future-contact-form.ts), and the prior [`full-site-audit-report.md`](./full-site-audit-report.md), [`ga4-implementation-report.md`](./ga4-implementation-report.md) and [`seo-expansion-implementation-report.md`](./seo-expansion-implementation-report.md).

### GA4, SEO and data-handling baseline

- GA4 is integrated through the App Router `GoogleAnalytics` component, configured centrally from `NEXT_PUBLIC_GA_ID`, and gated by an explicit accept choice plus an exact HTTPS `sihleb.co.za` host check. Consent is stored as a choice only. The local source does not permit analytics on localhost or `test.sihleb.co.za`.
- Custom analytics use the central allowlist in [`lib/analytics.ts`](../lib/analytics.ts): `whatsapp_click`, `contact_form_start`, `contact_enquiry_draft`, `express_enquiry`, `pricing_cta_click` and `service_cta_click`. No `generate_lead` event is emitted because the current browser flow cannot confirm that a WhatsApp draft was sent. Page-view tracking is through the GA component/GA history measurement, not an additional app route handler.
- The site has canonical metadata, a generated sitemap and robots route, `Service`, `BreadcrumbList`, `BlogPosting`, `Organization` and `WebSite` structured data. Local canonical defaults to `https://sihleb.co.za`. `/portal-preview` is excluded from the sitemap and marked noindex.
- The current Privacy Policy says the site uses Resend, Upstash, Cloudflare/Turnstile and Google PageSpeed Insights, describes enquiry retention and says an audit URL is sent to PageSpeed. These claims are **not verifiable from this repository**: the corresponding integrations, dependencies and endpoints are absent, and the current local audit page does not perform a check. They may refer to services outside this repository, but that cannot be assumed. The policy and any separate production implementation need owner/legal verification before new data processing is introduced.
- A previous local audit report raised a street-address disclosure question. This report does not reproduce an address. The current repository's local policy preview omits contact details; the public production copy cannot be verified within this scope. Do not add a street address to the website, metadata, generated reports or structured data. Resolve any legal disclosure question separately with qualified advice.

## 2. Public competitive feature analysis

The competitor review used public pages and the publicly available sitemap. No form was submitted with a real business URL, no consultation was booked, no WhatsApp message was sent, and no private code, database or hosting was inspected. Page content can change; observations below describe the public experience seen on 22 December 2026.

| Feature | Publicly observable customer problem and journey | SihleB adaptation |
|---|---|---|
| Free website review | The [audit page](https://elevateus.co.za/audit/) asks for a public URL and an authorization acknowledgement, describes public-page checks and an automated preliminary assessment, and offers plain-language limits. The page says submitted URLs/findings may be stored. Its scoring rubric and actual report output were not observable without submitting a site, so a score out of 100 is not verified as a competitor feature. The likely public path is homepage → URL/authorization → findings → human consultation. | Offer a clearly scoped, no-sign-up first pass. Publish the checks, scoring method, limits, data handling and consultation next step. Keep the report useful without claiming legal review, a full audit or ranking outcomes. |
| Interactive pricing/quote builder | The [plans page](https://elevateus.co.za/plans/) publicly shows an enquiries-per-month care selector, build-plan selection, monthly care options and a printable quote flow. It lets a visitor move from a planning tool into a quote and WhatsApp follow-up. The page states that quote details are stored; this public claim does not verify how storage works. | Start with a guided selector using only SihleB's approved package scope and prices. Return a package fit or “needs scoping,” not a fabricated total or discount. Preserve the existing written-quote step. |
| Industry demonstrations | The [industry index](https://elevateus.co.za/industries/) and [demo gallery](https://elevateus.co.za/demos/) present multiple trade-specific design demonstrations. Public copy labels them as concepts/demos and explicitly separates fictional names, reviews and prices from commissioned work. Some demos describe interactive tools. | Use carefully labelled concept demos for sectors without client evidence. For existing client sectors, link accurately to portfolio previews. Do not invent client results, reviews or features. |
| Google Business Profile | The [GBP service page](https://elevateus.co.za/google-business-profile/) describes setup, category/service details, service areas, real photos, review guidance and ongoing posts/optimisation by plan. It does not promise top placement. | A SihleB service could start as client-owned, manual setup and optimisation, subject to eligibility, verified information, access and an approved scope. Keep the client as primary owner and avoid promises about Maps visibility. |
| SEO, AEO and GEO | The [SEO page](https://elevateus.co.za/seo-for-trades/) positions technical foundations separately from recurring content, local profile activity and reporting. It publicly states that rankings and AI mentions are not guaranteed. | Distinguish the technical SEO already described in SihleB builds from separately scoped ongoing work. Define measurable deliverables and avoid promises of rankings, leads or AI citations. |
| Hosting/care/growth | The [plans page](https://elevateus.co.za/plans/) separates hosting, edits/profile activity and search work into recurring options. This makes the post-launch relationship visible alongside the build. | Clarify SihleB's existing hosting, maintenance and SEO offerings without introducing competitor-style prices or plan names. Prevent confusion between the one-time “Growth” website package and any future recurring SEO service. |
| Project process | The [how-it-works page](https://elevateus.co.za/how-it-works/) gives four visible stages: business brief, confirmed scope, review, launch checklist, with an asset checklist and revision expectations. | Present the existing SihleB process with equally clear decision points, client inputs, scope approval, feedback rounds and handover. Confirm any revision count from approved terms before publishing it. |
| Educational content | The [Answers hub](https://elevateus.co.za/answers/) and [blog](https://elevateus.co.za/blog/) answer pricing, timing, ownership, local search, mobile use and contact-flow questions, then link back to plans or consultation. | Expand the existing Insights content from real customer questions and link related articles to relevant services/estimator steps. Avoid repetitive keyword pages and unsupported SEO claims. |
| Interactive concierge | The homepage exposes an “Ask” control, search field and keyboard shortcut. A public test query about website cost returned published price information; advancing the guide led toward the quote builder. This is observable guided navigation; its underlying implementation was not inspected. | A SihleB v1 should answer only from approved service, price, process and FAQ content, link to those sources, and route uncertain questions to contact. Start with deterministic search/decision paths; consider generative AI only after privacy, accuracy and operating costs are approved. |

Sources: [Elevate home](https://elevateus.co.za/), [audit](https://elevateus.co.za/audit/), [plans](https://elevateus.co.za/plans/), [industries](https://elevateus.co.za/industries/), [demos](https://elevateus.co.za/demos/), [Google Business Profile](https://elevateus.co.za/google-business-profile/), [SEO for trades](https://elevateus.co.za/seo-for-trades/), [how it works](https://elevateus.co.za/how-it-works/), [answers](https://elevateus.co.za/answers/), [booking](https://elevateus.co.za/book/) and [blog](https://elevateus.co.za/blog/).

## 3. Existing SihleB functionality to reuse

- **Packages and scope:** [`components/marketing-pages.tsx`](../components/marketing-pages.tsx) and [`lib/site-content.ts`](../lib/site-content.ts) hold the existing package descriptions, FAQs, services, resource pages and local articles.
- **Contact path:** [`components/enquiry-form.tsx`](../components/enquiry-form.tsx) and [`components/express-enquiry-form.tsx`](../components/express-enquiry-form.tsx) provide native validation, service/package prefill and a WhatsApp draft. Reuse the draft path unless an owner-approved server-side email service is separately implemented.
- **WhatsApp:** [`lib/whatsapp.ts`](../lib/whatsapp.ts) centralizes the destination and default message. Do not copy the destination or message text into analytics.
- **Consent and analytics:** [`components/analytics-consent.tsx`](../components/analytics-consent.tsx) and [`lib/analytics.ts`](../lib/analytics.ts) already provide consent-gated analytics, central event filtering and safe event parameters. New tracking should extend these utilities only after approval.
- **Industry/portfolio:** [`lib/seo-pages.ts`](../lib/seo-pages.ts), [`components/seo-pages.tsx`](../components/seo-pages.tsx) and [`lib/site-content.ts`](../lib/site-content.ts) define the current industry content and explicitly typed client/internal project records.
- **SEO and shared presentation:** [`lib/seo.ts`](../lib/seo.ts), [`app/sitemap.ts`](../app/sitemap.ts), [`components/breadcrumbs.tsx`](../components/breadcrumbs.tsx), [`components/json-ld.tsx`](../components/json-ld.tsx) and [`app/globals.css`](../app/globals.css) provide canonical metadata, sitemap, structured data, navigation and visual tokens.
- **Support preview:** [`components/portal-preview.tsx`](../components/portal-preview.tsx) is useful as a content/design starting point only; its disabled controls are not an account or request system.

Approved published price references to retain exactly: Essential R7,700 (up to five pages), Launch R13,700 (up to ten), Growth R18,500 (up to twenty), Signature R32,000+ (scoped); SihleB Express R4,200 once-off or R450/month on its stated 12-month plan. The site also publishes standalone hosting from R250/month, qualifying package hosting renewal at R149.99/month after the included first year, maintenance from R450/month, and business email renewal at R35.99/mailbox/month. The written quote and existing terms remain authoritative. No new prices, discounts or recurring-plan rates are proposed here.

## 4. Proposed features

### A. Free Website Check — `/website-check`

- **Target/customer problem:** A business owner who suspects their current public site is unclear, difficult to use on mobile or weak at turning visits into enquiries.
- **Commercial purpose and path:** Show a transparent first-pass result → explain the top priorities → offer a relevant consultation. It should not require an account or contact details to see the report. The existing `/free-website-audit` URL is only informational; avoid two competing audit pages. If `/website-check` is approved, decide whether to reuse the existing route or permanently redirect it while preserving links.
- **MVP and score:** Audit the submitted public URL (initially the submitted page only) and show four transparent category scores, suggested at 25 points each: technical/mobile, SEO/answer readiness, conversion/contact, and trust signals. Show each check as passed, needs attention or not assessed, with a short explanation. Overall score is the sum out of 100; publish weights and limitations. Rank the three highest-priority improvements using a documented severity/impact rule. Do not score legal compliance or claim an accessibility/security certification.
- **Report:** Render a printable, client-side report with the checked URL/path, timestamp, category/overall scores, findings and next steps. Do not store a copy by default. Do not require PDF generation or upload in the MVP.
- **Dependencies/complexity:** **High.** A server-side URL fetcher needs an approved runtime and rigorous SSRF protections; none is present locally. Choose between a dedicated constrained audit worker with egress controls and an approved external audit provider only after infrastructure, privacy, cost and vendor review. Google PageSpeed Insights is mentioned in current legal copy but is not configured/verified here.
- **Operational risks:** Timeouts, blocked sites, redirects, anti-bot pages, incorrect results, abuse and API quotas. Clearly show “not assessed” instead of silently treating fetch failures as passing. A checkbox is an authorization attestation, not cryptographic ownership proof.
- **Measurement:** Under accepted GA consent only, track `website_check_start`, `website_check_complete`, `website_check_result_cta` and optionally `website_check_print`. Parameters may include category score bands, check counts and CTA type. Never send the submitted URL, hostname, query string, page text, contact values or full findings to GA.

#### SSRF, validation and abuse controls

1. Parse and normalize with a standards-based URL parser. Permit only `http`/`https` on ports 80/443; reject credentials, unsupported schemes, malformed hostnames and non-public literal IPs. Strip fragments and avoid forwarding URL query parameters to logs, GA or reports.
2. Resolve all A and AAAA records and reject loopback, private, link-local, unique-local, multicast, reserved, documentation and IPv4-mapped private ranges. Pin the validated public address for the connection to prevent DNS-rebinding between validation and fetch. Revalidate and pin every redirect target; use manual redirects with a small maximum (suggested: three).
3. Use GET only, no cookies/authentication, no client credentials, no arbitrary ports, no script execution and no automatic downloads. Accept HTML only. Suggested initial ceilings for security review: 8–10 second total timeout, roughly 2 MiB response body, one submitted page, and bounded parser work. These are planning values, not configured limits.
4. Enforce a distributed rate limit before fetching and a per-host/capacity limit. A process-local counter is insufficient across replicas. There is no verified Upstash/Redis service in this repository. Do not retain raw client IPs in analytics; any abuse-control identifiers need short TTL and documented handling.
5. Add tests for private IPv4/IPv6, alternate encodings, localhost aliases, DNS rebinding, redirects to private targets, oversized/chunked responses, slow responses, non-HTML content, malformed markup and concurrent abuse. Consider an egress firewall/isolated worker; do not assume the Next.js host or Coolify has one.

#### Storage and privacy recommendation

Default to **no result or URL persistence**: return the report for the current session, set no-store caching, and keep the result in browser memory for printing. Do not retain full HTML, screenshots or page text. If a visitor separately requests follow-up, show a separate consent and collect only the contact details required for that response plus a minimal result summary. For planning, consider a 90-day maximum for unconverted lead records, subject to owner/legal approval and alignment with the published privacy policy; define deletion/access controls before storage exists. Do not reuse the current policy's retention statement as evidence of a configured database.

### B. Website Project Estimator

- **Target/problem:** A new or redesign prospect who is unsure whether they need Express, a standard package or a custom scope.
- **Path/value:** Guided questions → package fit and existing published starting price → explicit “indicative, not a quote” explanation → current `/contact` form/WhatsApp handoff or consultation.
- **Inputs:** New site/redesign; business site/store; approximate page band; requested functionality (forms, booking, e-commerce, integrations); content readiness; optional hosting, maintenance, email or SEO interest. Avoid requiring name/email until a visitor chooses to enquire.
- **Rules:** Map only to existing approved offers. Express is fixed-scope, not a general one-page custom estimate. Essential, Launch and Growth display their exact published caps/prices. Signature remains “R32,000+ / scoped”; e-commerce, portals, bookings, integrations, over-cap pages and unclear requirements route to manual scoping. Content readiness can explain timing dependencies but must not invent a price adjustment. Do not calculate add-ons without approved rates.
- **Dependencies/complexity:** **Medium.** A client-side decision tree can reuse the existing pricing data and package-prefill contact form. Keep the price source centralized to avoid divergent package values.
- **Risks/operations:** Outdated prices, implying a fixed quote, confusing the one-time Growth package with recurring SEO, or implying a particular package guarantees results.
- **Measurement:** `project_estimator_start`, `project_estimator_complete`, `estimator_contact_click`; safe fields such as selected package ID, page band, business/store category and whether a custom-scope branch was reached. No free-text answers or contact data in analytics.

### C. Industry Solutions and Demonstrations

- **Target/problem:** Businesses across South Africa need websites that explain their services, establish credibility and make it easy for customers to enquire. SihleB provides the website and digital-development work; it does not provide the underlying construction, medical, financial or other sector services.
- **Path/value:** Search or referral → useful service/industry guidance → relevant genuine client preview or clearly labelled concept → suitable package/service → consultation. Use industry phrases to understand search intent and plan useful content, not as instructions to repeat exact-match terms unnaturally.
- **Commercial objective:** Make SihleB’s existing website design, development, e-commerce, hosting, SEO and custom digital services discoverable to appropriate businesses, while converting qualified visitors through the existing pricing and enquiry paths.
- **Current evidence:** Existing industry pages cover solar/energy, travel/tourism, manufacturing, mining services, beauty/wellness and technology/ICT. Reuse the genuine portfolio references listed below. No new pages or demos are authorized by this strategy alone.

#### Industry search-intent coverage

These are candidate topic and phrase ideas, not a requirement to create a page for every sector or target every phrase verbatim.

| Industry / audience | Candidate website-service searches |
|---|---|
| Construction and building | Construction website design South Africa; construction company website development; building contractor website design; civil construction website design; building and renovation website design; property development company website design; construction services website development. |
| Solar, energy and electrical power | Solar company website design; solar installation website development; renewable energy website design; energy company website development; inverter repair website design; backup power company website design; electrical power solutions website design; solar installation business website South Africa. |
| Manufacturing and industrial businesses | Manufacturing website design South Africa; industrial company website development; factory website design; manufacturing supplier website design; engineering manufacturer website design; industrial equipment website design; product catalogue website development; B2B manufacturing website design. |
| Travel, tourism and hospitality | Travel agency website design; travel management website development; tourism website design South Africa; tour operator website development; travel company website design; accommodation website design; guesthouse website development; lodge website design; hotel website development; safari website design; booking enquiry website development. |
| Mining and mining services | Mining company website design; mining services website development; mining contractor website design; mining supplier website design; mining equipment website development; mineral exploration company website design; mining engineering website design; industrial mining website development. |
| Beauty, wellness and personal care | Beauty salon website design; beauty bar website development; nail salon website design; hair salon website development; spa website design; skincare business website design; beauty therapist website development; wellness business website design; aesthetic clinic website design. |
| Plumbing and water services | Plumbing company website design; plumber website development; plumbing contractor website design; water services website design; drainage company website development; borehole services website design; plumbing maintenance website development. |
| Electrical contractors and engineering | Electrician website design; electrical contractor website development; electrical engineering website design; electrical services company website design; industrial electrical website development; engineering company website design; technical services website development. |
| Professional services and consulting | Professional services website design; consulting company website development; business consulting website design; management consulting website development; corporate consulting website design; business advisory website development; professional consultant website design; specialist consultancy website development. |
| Information technology and technology businesses | IT company website design; technology company website development; software company website design; IT support business website design; ICT company website development; managed IT services website design; digital solutions company website design; custom software development South Africa; web application development South Africa. |
| Property and real estate | Real estate website design South Africa; property company website development; estate agency website design; property management website development; real estate agent website design; property development website design; commercial property website development; property investment website design. |
| Retail and e-commerce | Retail website design South Africa; online store development South Africa; e-commerce website design for retailers; shop website development; clothing store website design; product catalogue website development; wholesale business website design; online shopping website development; retail business website design. |
| Automotive and vehicle services | Automotive website design South Africa; motor repair website development; vehicle workshop website design; auto electrical website design; car dealership website development; vehicle parts supplier website design; tyre shop website design; fleet services website development; vehicle maintenance website design. |
| Transport, logistics and distribution | Logistics company website design; transport company website development; freight company website design; courier business website development; distribution company website design; trucking company website development; supply chain company website design; fleet management website development. |
| Agriculture and farming | Agricultural website design South Africa; farming business website development; agricultural company website design; farm website development; agricultural equipment website design; agricultural supplier website development; farming services website design; agribusiness website development. |
| Security and protection services | Security company website design; security services website development; security installation website design; CCTV company website development; access control company website design; security solutions website development; private security business website design. |
| Cleaning and facilities management | Cleaning company website design; commercial cleaning website development; cleaning services website design; facilities management website development; property maintenance website design; industrial cleaning website development; hygiene services website design. |
| Food, restaurants and catering | Restaurant website design South Africa; catering company website development; food business website design; takeaway website development; bakery website design; food supplier website development; restaurant menu website design; hospitality business website development. |
| Events and entertainment | Event company website design; event management website development; event planner website design; wedding services website development; entertainment company website design; conference services website development; event equipment rental website design; events business website development. |
| Healthcare and medical services | Healthcare website design South Africa; medical practice website development; doctor website design; dental practice website development; physiotherapy website design; healthcare clinic website development; medical services website design; healthcare professional website development. |
| Education and training | Education website design South Africa; training company website development; training provider website design; school website development; college website design; skills development website design; corporate training website development; online learning website development. |
| Finance, accounting and insurance | Accounting firm website design; financial services website development; bookkeeping business website design; tax consultant website development; insurance company website design; financial consulting website development; accounting practice website design; professional financial services website development. |
| Legal and business administration | Law firm website design South Africa; legal practice website development; attorney website design; legal consulting website development; business administration website design; company registration services website development; corporate services website design. |
| Creative, branding and media businesses | Creative agency website design; branding company website development; graphic design studio website design; photography website development; video production company website design; marketing agency website development; media company website design; creative business website development. |
| Small businesses, startups and premium/established businesses | Small business website design South Africa; website design for small businesses; small business website development; startup website design South Africa; entrepreneur website development; local business website design; business website design packages; premium website design South Africa; luxury website design South Africa; high-end website development; bespoke website design South Africa; corporate website design South Africa; premium business website development; professional brand website design; custom website development for established businesses. |

For premium and established businesses, position services around design quality, brand presentation, usability, agreed custom functionality and professional execution. Do not describe every standard package as bespoke or enterprise-level.

#### Service-specific search-intent coverage

In addition to industry topics, maintain discoverability for the actual SihleB services:

| Service | Candidate searches |
|---|---|
| Website design and development | Custom website design South Africa; professional website development; business website redesign; responsive website design; corporate website development; website development company South Africa. |
| E-commerce | E-commerce website development South Africa; online store design South Africa; e-commerce website redesign; online shop development; product catalogue website development. |
| Hosting and maintenance | Website hosting South Africa; managed website hosting; business website maintenance; website support services; website management services; business email hosting. |
| SEO and website optimisation | Technical SEO services South Africa; website SEO optimisation; website performance optimisation; website speed optimisation; business website SEO; website search engine optimisation. |
| Custom software and web applications | Custom software development South Africa; web application development South Africa; business web applications; custom business software; business process web applications; custom digital solutions. |
| Landing pages | Landing page design South Africa; business landing page development; lead generation landing pages; professional landing page design; small business landing page design. |

#### Existing portfolio authority and evidence boundaries

Use real commissioned work accurately and link to its existing destination:

| Existing project | Relevant sector |
|---|---|
| Travel Class SA | Travel management and tourism |
| Eclipse Power Energy | Solar and energy |
| SPOT Inverter Repairs | Inverter repair and energy services |
| Armstrong SVT | Manufacturing and branding |
| Siko Mining Services | Mining services |
| Lolly Beauty Bar | Beauty services |
| NMAS Innovations | ICT and technology; clearly identify as an internal project |

Do not invent project features, client outcomes, rankings, performance statistics, testimonials, certifications or experience. Keep concept and demonstration work visibly separate from commissioned client projects.

#### Page selection and implementation rules

Evaluate commercial value before creating any industry landing page. Potential URL themes include `/industries/construction/`, `/industries/solar-energy/`, `/industries/manufacturing/`, `/industries/travel-tourism/`, `/industries/mining/`, `/industries/beauty-wellness/`, `/industries/plumbing/`, `/industries/electrical-engineering/`, `/industries/professional-services/`, `/industries/technology/`, `/industries/real-estate/`, `/industries/retail-ecommerce/`, `/industries/automotive/`, `/industries/logistics-transport/`, `/industries/agriculture/`, `/industries/security/`, `/industries/cleaning-facilities/`, `/industries/food-hospitality/`, `/industries/events/`, `/industries/healthcare/`, `/industries/education-training/`, `/industries/finance-accounting/`, `/industries/legal/`, `/industries/creative-media/`, `/industries/small-business/` and `/industries/premium-businesses/`. These are possibilities, not an approved route backlog.

Prioritise candidate pages where:

1. Search intent is commercially relevant.
2. SihleB can provide a genuine, relevant website solution.
3. Original useful content can be produced.
4. There is matching portfolio evidence or a credible explanation of the sector’s web requirements.
5. There is a clear enquiry path.

Start with existing portfolio-backed industries, then assess small businesses/professional services, e-commerce/retail, construction/engineering/technical services, hospitality/tourism, and premium/established businesses. Assess remaining sectors through a future content programme, not an automatic bulk launch. Industry/geographic combinations may be used naturally where useful, but do not create hundreds of near-identical location pages or thin doorway pages. Do not imply medical accreditation, regulatory compliance or specialist healthcare functionality unless verified.

- **Dependencies/complexity:** **Medium.** Research, approved sector content, portfolio verification, design and imagery rights. Reuse the current industry route/data structure; a keyword list alone is not a reason to create a page.
- **Risks/operations:** Thin/repetitive content, keyword stuffing, fabricated authority, users mistaking concepts for client work and claims outside SihleB’s actual services. Review facts, page purpose, evidence and links before publication.
- **Measurement:** `industry_demo_open`, `industry_demo_interaction`, `industry_consultation_click` with industry slug and interaction type only. Continue existing `service_cta_click` / `whatsapp_click` where appropriate, not duplicate them.

### D. Google Business Profile Services

- **Target/problem:** Eligible local/service-area businesses may have incomplete or inconsistent profile information and unclear review/post routines.
- **Path/value:** GBP service page → eligibility and account-ownership check → scoped setup/optimisation → optional maintenance/reporting.
- **Realistic scope:** Business-supplied name, primary/secondary categories, service list, description, hours, service areas, website/phone links, rights-cleared real photos, and a neutral review-request process. The business remains primary owner; use delegated manager access, not shared passwords. For eligible service-area businesses, verify address-display choices against current Google rules and the owner's instructions.
- **Dependencies/complexity:** **Medium** for owner-guided manual setup; **High** for recurring API automation. No GBP API, profile-management integration or service is present locally. Confirm eligibility, current policy, client permissions, workload and a separate price/contract before selling it.
- **Risks/operations:** Suspensions caused by inaccurate details, unauthorized edits, review gating/incentives, profile ownership disputes, image rights and implied ranking guarantees. No ranking or local visibility guarantee.
- **Measurement:** Existing `service_cta_click` can identify a GBP service CTA after the central analytics allowlist supports that category. If maintenance is approved, track aggregate post/report CTA interactions, not profile login data or review contents.

### E. Website Care and Growth Services

- **Target/problem:** Clients need a clear post-launch contact, hosting and improvement path instead of treating a launched site as unsupported.
- **Path/value:** Build completion → hosting renewal/care choice → scoped maintenance → optional separately scoped search/visibility work.
- **Recommended structure:** Clearly separate (1) website development, (2) managed hosting, (3) maintenance/care, (4) technical SEO foundations included in relevant builds, and (5) ongoing SEO/content/performance work quoted only after scope is agreed. Publish what each service includes, response expectations, exclusions, renewal/cancellation and ownership/handover terms. Keep existing published prices unchanged; any recurring SEO or GBP price requires owner approval. Do not reuse “Growth” as a care-plan name without resolving its existing package meaning.
- **Dependencies/complexity:** **Medium** for service definition and page clarity; **High** if it includes authenticated portal workflows, automatic billing, monitoring or recurring reports. Current support portal is a nonfunctional preview.
- **Risks/operations:** Unpriced obligations, vague edit limits, conflating hosting and maintenance, support expectations beyond capacity and misleading “growth” promises.
- **Measurement:** Current consent-gated service/pricing/WhatsApp events, plus aggregate renewal/care CTA clicks if a real offer exists. Do not send client account, website credentials or support-ticket details to GA.

### F. Project Process

- **Target/problem:** A prospect or new client needs to know what happens, what they must supply and when decisions are required.
- **Path/value:** Consultation → agreed scope/content/terms → design review → build/testing → launch/handover → support.
- **Current baseline:** Homepage and Services copy describe six stages (conversation/discussion, direction/scope, first impression/design, build/development, handover/launch and long-term support). They are not consistently presented as the named Discovery, Design, Development and Launch process. Express separately states its fixed scope and one consolidated revision round. The general package cards do not publish a revision count.
- **Recommendation:** Use one client-facing process with explicit outputs and decision gates. List client-supplied copy/assets, approvals and access requirements; confirm scope and payment before work; explain feedback/revision rounds only after checking signed terms; document mobile/form/link testing, launch prerequisites, ownership and handover. Keep the published delivery window conditional on content, scope and approvals.
- **Dependencies/complexity:** **Low** for content/process clarification; legal/owner review required for revision, timing and ownership statements.
- **Risks/operations:** Publishing revision or delivery promises not present in contracts; accepting launch blockers as implicit scope.
- **Measurement:** Existing contact and CTA events; optionally measure process-page CTA, not a “lead” until a submission is actually received.

### G. Educational Resources

- **Target/problem:** Owners research cost, timing, hosting, SEO and readiness before they are comfortable contacting a studio.
- **Path/value:** Search/social/referral → useful answer → related service, estimator or website check → consultation.
- **Recommendation:** Build on the four existing articles and FAQ with practical, experience-grounded material: launch content checklist, redesign decision guide, e-commerce scope/readiness, hosting renewal/ownership, maintenance vs hosting, local profile vs website, privacy-conscious analytics, and what AI-search visibility can/cannot be measured. Link each resource to a relevant current service and update it when prices/terms change.
- **Dependencies/complexity:** **Low** for a small editorial backlog; subject-matter review and a named content owner are required.
- **Risks/operations:** Stale pricing, legal/SEO overclaims, generic AI-generated articles and doorway pages. Use real enquiry questions and cite claims; do not publish unsupported case results.
- **Measurement:** Existing page views plus consented article-to-service/pricing CTA events; do not track raw search queries or form text.

### H. Website Concierge

- **Target/problem:** Visitors do not know which page, service or package answers their question.
- **Path/value:** Ask a question → source-linked answer → relevant service/pricing/estimator page → consultation. Use it to help navigation, not to replace a qualified quote or support agent.
- **Recommendation:** Start with a searchable, curated FAQ/decision tree sourced from approved local content and current prices. Answer only supported questions, show links to the source page, state when information was last reviewed, and fall back to contact when scope is custom or uncertain. Do not accept customer account/support data. Voice is a later enhancement.
- **Dependencies/complexity:** **Medium** for deterministic search; **High** for a generative model, remote inference, privacy review, monitoring and ongoing content governance.
- **Risks/operations:** Stale prices, hallucinated discounts/contracts, prompt injection, sensitive free text, provider data retention, latency and token cost. If a model is later approved, keep provider keys server-side, constrain answers to approved material, add an explicit uncertainty fallback and review data-processing terms.
- **Measurement:** `concierge_open`, `concierge_answer_route_click`, `concierge_fallback` with approved intent/category and route only. Never transmit/store raw question text or personal details in GA. Keep the existing consent gate and central event utility.

## 5. Coherent customer journey and analytics

**Discovery → Website Check → Project Estimator → Enquiry/Consultation → Project → Client Support**

1. Discovery comes from existing service/industry pages and useful Insights.
2. A visitor can run an anonymous preliminary check and print findings.
3. The estimator uses known answers to suggest an existing package or an explicit custom-scope conversation.
4. Contact currently prepares a WhatsApp draft; the visitor sends it manually. Optional server-side email is a separate, owner-approved backend project.
5. Consultation confirms fit and produces the formal scope/quote.
6. Project process and handover lead to hosting/care; the portal remains future work requiring real authentication and backend services.

Potential additional GA4 event names are proposals, not current events: `website_check_start`, `website_check_complete`, `project_estimator_start`, `project_estimator_complete`, `industry_demo_open`, `gbp_service_cta`, `care_service_cta`, `concierge_open` and `concierge_fallback`. Add them only through [`lib/analytics.ts`](../lib/analytics.ts), with consent checks and parameter allowlists. Avoid sending URLs, raw text, customer fields, IPs, account data or support content. Do not call a draft a `generate_lead`; reserve that event for a genuinely completed, observable handoff.

## 6. Security, privacy and infrastructure boundaries

- **No backend assumed:** no local database, authentication, Redis, email-delivery or profile APIs are configured. The future contact recipient constant is not an email-delivery implementation. Existing provider statements in the Privacy Policy need verification against any separately operated production systems.
- **Secret handling:** future API keys and mail credentials must be server-only, never `NEXT_PUBLIC_*` values or client-bundled code. The intended internal enquiry recipient must remain server-side and must never be rendered in public pages or metadata.
- **POPIA/data minimisation:** show a clear notice before URL processing; do not require contact information for an automated report; use a separate affirmative choice for follow-up; define controller/operator roles, purposes, providers, retention and deletion before storage. Do not store audit snapshots by default.
- **Street address:** do not publish a street address in service content, legal pages, metadata, schema, audit reports or generated answers. Avoid `LocalBusiness`/address/geo-coordinate schema. Any statutory-disclosure question should be resolved privately with qualified advice, without exposing the address on the website.
- **Third parties:** PageSpeed, Upstash, Resend, Turnstile, Google Business Profile APIs, scheduling providers and any AI service require separate verification, vendor/privacy review, cost approval and configuration. None should be assumed available from the repository or from Coolify.
- **Operational:** audit fetches need time/body limits, distributed rate limiting, abuse monitoring, error handling and deletion controls. The support portal needs authentication, per-client authorization, secure file upload, malware scanning, audit logging, backup/retention rules and account recovery before it can accept real requests.
- **Domain/deployment:** no production or old-site configuration was touched. New code must not be deployed to `test.sihleb.co.za`; production environment, canonical origin, privacy copy and any public service claims require owner approval.

## 7. Prioritised implementation roadmap

Complexity covers the likely engineering and operational work, not only the UI. Each phase requires explicit owner approval before implementation.

### Phase 1 — Lead-generation foundation

**Scope:** Resolve the audit route/content and privacy discrepancy; approve a safe audit architecture, score rubric and retention approach; implement the constrained `/website-check` MVP and consultation CTA. Keep current WhatsApp-draft behavior unless a separate server-side enquiry service is approved.

**Complexity:** High, primarily due to SSRF-safe public URL retrieval and operational controls.

**Acceptance/testing:**

- Authorization acknowledgement required; report explicitly says automated preliminary assessment, not legal/security audit or ranking guarantee.
- Deterministic four-category score totals 100; every finding is explained; top three priorities follow a documented rule; unavailable checks are “not assessed.”
- SSRF test suite blocks private/reserved IPv4/IPv6, localhost aliases, DNS rebinding and redirects to internal targets; size, timeout, content-type and rate limits are tested.
- Report prints cleanly and can be generated without an account; default behavior stores no URL/result.
- Contact details are optional and separate from audit; if follow-up storage is enabled, consent, retention, access and deletion are tested.
- GA checks prove no event before consent/rejection; event payloads exclude URL, hostname, page text, query parameters and contact fields.
- No street address appears in rendered content, metadata, JSON-LD or report output.

### Phase 2 — Project estimation and conversion

**Scope:** Add an accessible guided estimator to the existing Pricing journey, package fit and custom-scope branches, explicit indicative-estimate wording, and a safe handoff to Contact/WhatsApp.

**Complexity:** Medium.

**Acceptance/testing:**

- Every route through new/redesign, site/store, page band, functionality, content readiness and add-on selections returns an existing approved package or “requires scoping.”
- Prices, page caps and terms match the published SihleB source exactly; no discounts, hidden fees or custom total are calculated.
- Complex features never appear as included unless the current package explicitly includes them.
- Keyboard/screen-reader operation, mobile layout, form validation, no-JS fallbacks as appropriate, and no PII in analytics are tested.
- The resulting contact message is a draft, not a received enquiry; status copy is accurate.

### Phase 3 — Industry solutions and educational content

**Scope:** Improve selected existing industry journeys using the expanded industry and service search-intent coverage above; prioritise portfolio-backed sectors, small businesses/professional services, e-commerce/retail, construction/technical services, hospitality/tourism and premium businesses. Consider new pages or clearly labelled concepts only after commercial and evidence review. Create an editorial queue from real customer questions.

**Complexity:** Medium.

**Acceptance/testing:**

- Each client reference links to its existing destination and is labelled client preview; internal work and concept demonstrations remain unmistakably labelled.
- No fabricated testimonials, reviews, metrics, service certifications or availability.
- Each approved page has distinct user intent, useful original content and a relevant SihleB service path; keyword lists inform research but are not copied as keyword-stuffed text, and no location/industry template spam is published.
- Healthcare, finance, legal and other regulated-sector content avoids implying accreditation, compliance or specialist functionality unless verified.
- Demo interactions work on keyboard and mobile and cannot be mistaken for a completed project.
- Articles are fact-checked, internally linked, and prices/terms have an update owner.

### Phase 4 — Recurring services and customer retention

**Scope:** Clarify hosting/care/ongoing SEO deliverables and approved rates; pilot manual GBP setup/optimisation with client-owned access; define portal requirements before building real client support.

**Complexity:** Medium for service definition/GBP pilot; High if the portal or recurring automation is included.

**Acceptance/testing:**

- Offer pages separate development, hosting, maintenance, technical SEO and ongoing SEO; only owner-approved prices/terms are displayed.
- GBP work has eligibility/access checklist, owner retains primary control, data is verified, review guidance follows policy, and no ranking guarantee is made.
- Portal authorization tests prove each client can access only their own requests/files; uploads are size/type constrained and malware-checked; retention and deletion work.
- Service SLAs, support boundaries, cancellation/renewal and escalation procedures are approved before selling.

### Phase 5 — Website concierge and advanced enhancements

**Scope:** Add a read-only, source-linked concierge over approved service/pricing/FAQ content. Start deterministic; consider a generative model or voice only after evidence shows the need and privacy/cost governance is ready.

**Complexity:** Medium for deterministic search; High for remote generative AI or voice.

**Acceptance/testing:**

- Answers match approved current content and link to a source; unknown, ambiguous and custom-scope questions fall back safely.
- Tests cover stale prices, unsupported discount requests, contractual/legal questions, prompt injection and service unavailability.
- No raw question, customer details or support data is sent to GA or retained without a separate approved purpose and notice.
- Provider keys remain server-side; latency, rate limits, spend alerts and vendor retention are monitored if an AI provider is approved.
- Voice is not enabled until accessibility, recording/transcription retention and microphone permission requirements are approved.

## 8. Features not recommended yet

- A production URL checker before a documented SSRF threat model, controlled egress, rate limiting and privacy/retention decisions.
- Persisting every audited URL, page snapshot or score as a marketing lead by default.
- Automatic prices/discounts for custom work or a quote that appears contractually binding.
- New industry/location SEO pages without distinct value, approved evidence or clearly labelled concept status.
- GBP ranking promises, fabricated reviews, review incentives or automated profile edits without owner delegation.
- A recurring SEO/GEO package price until deliverables, capacity, reporting method and cost are approved.
- A live client portal, file upload, payment/billing system or client database while authentication and operations are absent.
- A generative or voice concierge before approved content governance, privacy/vendor review, budget and fallback behavior.
- Collecting street addresses, publishing address schema, exposing an internal enquiry recipient, or sending page URLs/free text to analytics.

## 9. Decisions requiring owner approval

1. Website Check: canonical route (`/website-check` versus reusing `/free-website-audit`), check depth, draft 100-point rubric, fetch provider/hosting model, rate limits, whether results remain ephemeral, and any follow-up retention period.
2. Lead handoff: keep WhatsApp draft-only or separately approve server-side email delivery, provider, spam controls, privacy notice and operational response owner.
3. Privacy/legal: verify the current public policy's provider, audit, enquiry-retention and address statements against actual services. Resolve any statutory disclosure question privately; do not publish a street address.
4. Estimator: approve question set, mapping to packages, handling of e-commerce/custom work, and exact indicative-estimate wording.
5. Industry: select which sectors from the expanded strategy warrant content investment; verify portfolio associations and approve any concept demos, labels and assets. Confirm no copy is presented as commissioned work or client results.
6. GBP/care: confirm eligibility, staff capacity, responsibilities, deliverables, access model, service names and any new prices/renewal terms.
7. Process: approve client inputs, timing language, scope-change steps and revision limits against the actual contract.
8. Concierge: approve curated source content, update owner, data/logging policy and whether a third-party AI service is ever acceptable.
9. Production activation: separately approve any new service/environment variables and deployment target. No Coolify, DNS, Cloudflare or production work was performed here.

## Verification and limits

This was an analysis/documentation task. No dependencies were installed, no application tests/builds were run, and no application source or configuration was changed. Existing package scripts and the previously completed local GA4/SEO checks were inspected as repository context, not rerun for this report. No production database, deployment, `test.sihleb.co.za`, client website destination, account or private competitor system was accessed.
