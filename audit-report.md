# SihleB Digital Studio — Website Conversion & Trust Audit

## Audit Overview

**Role:** Principal UX Strategist, Conversion Rate Optimisation Specialist, SEO Architect, and Senior Next.js Engineer

**Scope:** READ-ONLY comprehensive audit of the existing SihleB Digital Studio website

**Business Foundation (Confirmed):**
- Target market: Established South African owner-run service businesses (trades, health/wellness, professional services, local services, simple hospitality)
- Gauteng initial focus, nationwide remote service
- Commercial positioning: Professionally designed, custom-built websites with managed hosting, Website Care and ongoing support
- Plans: Essential (R950/month recommended), Express (R450/month entry-level), Launch, Growth, Signature
- Identity: SihleB Digital Studio, a division of NMAS Innovations (Pty) Ltd
- Approved headline: "Your Website Should Make You Money—Not Just Look Pretty."
- Approved colour palette: --color-primary: #071A23, --color-background: #F2F7FA, --color-accent: #74DBCC, --color-secondary: #152C32, --color-muted: #C6DADB, --color-text-dark: #071A23, --color-text-light: #F2F7FA
## 3. Route Inventory
## 2. Website-Wide Navigation Audit

### Header Analysis (`components/site-header.tsx`)

**Current Main Navigation Links (in order):**
- Home (logo)
- About Us
- Services
- Work
- Pricing
- Insights
- Client Support (portal-preview)
- Contact
- Website Check
- **Managed Plans** — prominent as navigational CTA

**Audit Findings:**

| Aspect | Assessment |
|--------|------------|
| **Header crowding** | The header contains 10 navigation links plus the Managed Plans CTA. This is on the dense side, but the logo Home link eliminates the need for a separate Home item. |
| **Managed Plans as primary action** | The "Managed Plans" link (`/express`) appears as a nav CTA with arrow icon, but it competes with other important links. The homepage's primary CTA ("Explore Managed Website Plans → /express") is stronger and more prominent. The navigation link is secondary. |
| **Support grouping** | "Client Support" (portal-preview) is grouped in the nav alongside Contact and Website Check. This is reasonable but could be more distinct in the footer. |
| **Mobile menu** | The mobile toggle reveals all links in a vertical list. The clear hierarchy is preserved but the Managed Plans CTA loses visual prominence in the collapsed menu. |
| **All routes accessible** | All identified routes (/, /about, /services, /work, /pricing, /insights, /portal-preview, /contact, /website-check, /express, /service-areas, industry pages) are accessible through navigation. |
| **Footer secondary navigation** | The footer provides useful secondary navigation with Explore (About, Services, Work, Pricing, Managed Plans, Contact), Resources (Insights, Industry index, FAQ, hosting, maintenance), Service areas (province/city pages), and Legal/contact. |

**Recommendation:** The navigation hierarchy is functional. The Managed Plans primary CTA is better positioned on the homepage than in the header nav. Consider whether "Insights" and "Client Support" should remain in the main nav or move to the footer to reduce crowding.

### Footer Analysis (`components/site-footer.tsx`)

**Footer Grids:**

1. **Explore:** About Us, Services, Work, Pricing, Managed Website Plans, Contact
2. **Resources:** Insights, Website design by industry, FAQ, Website hosting, Website maintenance, Free website check
3. **Service areas:** All provinces and cities (Ekurhuleni, Johannesburg, Pretoria, Cape Town, Durban, etc.) + South Africa overview
4. **Legal & contact:** Privacy policy, Terms of service, Cookie policy, WhatsApp chat

**Assessment:** The footer provides excellent secondary navigation. It avoids competing with the main nav while giving visitors multiple routes to important pages. The service-area grid is comprehensive but could be overwhelming on mobile; consider progressive disclosure.

## 3. Route Inventory

| Route | Actual Page Title | Page Type | Primary Audience | Main Purpose |
|-------|------------------|-----------|------------------|--------------|
| `/` | Homepage | Home/sales conversation | Established SA service businesses | Primary sales conversation; earn trust, offer clear next step |
| `/about` | About the studio | About | Prospects evaluating fit | Story, philosophy, how we work, team identity |
| `/services` | Website design, development, hosting and support | Service hub | Prospects comparing service options | Present service cards with benefits and next steps |
| `/work` | Built for real businesses | Portfolio | Prospects assessing fit/capability | Showcase client previews (not performance case studies) |
| `/pricing` | Website packages and pricing | Pricing | Prospects comparing package scopes | Present package options |
| `/express` | SihleB Managed Website Plans | Commercial decision page | Prospects considering monthly subscription | Explain Express vs Essential, monthly terms, scope, allowances |
| `/contact` | Tell us what you're looking to build | Contact/enquiry | All prospects | Capture enquiries with service/package selection |
| `/faq` | Website design, hosting and support FAQs | FAQ | Prospects with common objections | Answer practical questions about timing, pricing, support |
| `/industries` | Website design for selected industries | Industry index | Prospects in specific sectors | Browse industry-specific website planning |
| `/industries/[slug]` | Individual industry page | Industry detail | Prospects in specific industry | Service + project previews + FAQs |
| `/website-check` | Free Website Check & SEO Audit | Lead generation tool | Prospects assessing their website | Automated preliminary technical + UX check |
| `/portal-preview` | Client Support (portal) | Support service | Existing clients | Get help with website updates, problems, new content |
| `/service-areas` | Service areas across South Africa | Service-area index | Prospects wanting geographic clarity | Describe remote coverage, province/city pages |
| `/web-design-[province]` | Province-level service area page | Service-area detail | Prospects in that province | Remote coverage + city references + FAQs |
| `/web-design-[city]` | City-level service area page | Service-area detail | Prospects in that city | Remote service coverage, no office claim |
| `/insights/[slug]` | Insight article | Resource | Prospects seeking educational content | SEO, launch timing, pricing, ongoing care articles |

**Missing/Unclear Routes:** None critical — all important pages exist.

**Overlapping/Unclear:** "Insights" and "Resources" in footer both link to industry planning and articles; slight overlap but clear enough distinction.
## 2. Website-Wide Navigation Audit

### Header Analysis (`components/site-header.tsx`)

**Current Main Navigation Links (in order):**
- Home (logo)
- About Us
- Services
- Work
- Pricing
- Insights
- Client Support (portal-preview)
- Contact
- Website Check
- **Managed Plans** — prominent as navigational CTA

**Audit Findings:**

| Aspect | Assessment |
|--------|------------|
| **Header crowding** | The header contains 10 navigation links plus the Managed Plans CTA. This is on the dense side, but the logo Home link eliminates the need for a separate Home item. |
| **Managed Plans as primary action** | The "Managed Plans" link (`/express`) appears as a nav CTA with arrow icon, but it competes with other important links. The homepage's primary CTA ("Explore Managed Website Plans → /express") is stronger and more prominent. The navigation link is secondary. |
| **Support grouping** | "Client Support" (portal-preview) is grouped in the nav alongside Contact and Website Check. This is reasonable but could be more distinct in the footer. |
| **Mobile menu** | The mobile toggle reveals all links in a vertical list. The clear hierarchy is preserved but the Managed Plans CTA loses visual prominence in the collapsed menu. |
| **All routes accessible** | All identified routes (/, /about, /services, /work, /pricing, /insights, /portal-preview, /contact, /website-check, /express, /service-areas, industry pages) are accessible through navigation. |
| **Footer secondary navigation** | The footer provides useful secondary navigation with Explore (About, Services, Work, Pricing, Managed Plans, Contact), Resources (Insights, Industry index, FAQ, hosting, maintenance), Service areas (province/city pages), and Legal/contact. |

**Recommendation:** The navigation hierarchy is functional. The Managed Plans primary CTA is better positioned on the homepage than in the header nav. Consider whether "Insights" and "Client Support" should remain in the main nav or move to the footer to reduce crowding.

### Footer Analysis (`components/site-footer.tsx`)

**Footer Grids:**

1. **Explore:** About Us, Services, Work, Pricing, Managed Website Plans, Contact
2. **Resources:** Insights, Website design by industry, FAQ, Website hosting, Website maintenance, Free website check
3. **Service areas:** All provinces and cities (Ekurhuleni, Johannesburg, Pretoria, Cape Town, Durban, etc.) + South Africa overview
4. **Legal & contact:** Privacy policy, Terms of service, Cookie policy, WhatsApp chat

**Assessment:** The footer provides excellent secondary navigation. It avoids competing with the main nav while giving visitors multiple routes to important pages. The service-area grid is comprehensive but could be overwhelming on mobile; consider progressive disclosure.
## Audit Overview

**Role:** Principal UX Strategist, Conversion Rate Optimisation Specialist, SEO Architect, and Senior Next.js Engineer

**Scope:** READ-ONLY comprehensive audit of the existing SihleB Digital Studio website

**Business Foundation (Confirmed):**
- Target market: Established South African owner-run service businesses (trades, health/wellness, professional services, local services, simple hospitality)
- Gauteng initial focus, nationwide remote service
- Commercial positioning: Professionally designed, custom-built websites with managed hosting, Website Care and ongoing support
- Plans: Essential (R950/month recommended), Express (R450/month entry-level), Launch, Growth, Signature
- Identity: SihleB Digital Studio, a division of NMAS Innovations (Pty) Ltd
- Approved headline: "Your Website Should Make You Money—Not Just Look Pretty."
- Approved colour palette: --color-primary: #071A23, --color-background: #F2F7FA, --color-accent: #74DBCC, --color-secondary: #152C32, --color-muted: #C6DADB, --color-text-dark: #071A23, --color-text-light: #F2F7FA
# SihleB Digital Studio — Website Conversion & Trust Audit
# SihleB Digital Studio — Website Conversion & Trust Audit

## Audit Overview

**Role:** Principal UX Strategist, Conversion Rate Optimisation Specialist, SEO Architect, and Senior Next.js Engineer

**Scope:** READ-ONLY comprehensive audit of the existing SihleB Digital Studio website

**Business Foundation (Confirmed):**
- Target market: Established South African owner-run service businesses (trades, health/wellness, professional services, local services, simple hospitality)
- Gauteng initial focus, nationwide remote service
- Commercial positioning: Professionally designed, custom-built websites with managed hosting, Website Care and ongoing support
- Plans: Essential (R950/month recommended), Express (R450/month entry-level), Launch, Growth, Signature
- Identity: SihleB Digital Studio, a division of NMAS Innovations (Pty) Ltd
- Approved headline: "Your Website Should Make You Money—Not Just Look Pretty."
- Approved colour palette: --color-primary: #071A23, --color-background: #F2F7FA, --color-accent: #74DBCC, --color-secondary: #152C32, --color-muted: #C6DADB, --color-text-dark: #071A23, --color-text-light: #F2F7FA

## 2. Website-Wide Navigation Audit

### Header Analysis (`components/site-header.tsx`)

**Current Main Navigation Links (in order):**
- Home (logo)
- About Us
- Services
- Work
- Pricing
- Insights
- Client Support (portal-preview)
- Contact
- Website Check
- **Managed Plans** — prominent as navigational CTA

**Audit Findings:**

| Aspect | Assessment |
|--------|------------|
| **Header crowding** | The header contains 10 navigation links plus the Managed Plans CTA. This is on the dense side, but the logo Home link eliminates the need for a separate Home item. |
| **Managed Plans as primary action** | The "Managed Plans" link (`/express`) appears as a nav CTA with arrow icon, but it competes with other important links. The homepage's primary CTA ("Explore Managed Website Plans → /express") is stronger and more prominent. The navigation link is secondary. |
| **Support grouping** | "Client Support" (portal-preview) is grouped in the nav alongside Contact and Website Check. This is reasonable but could be more distinct in the footer. |
| **Mobile menu** | The mobile toggle reveals all links in a vertical list. The clear hierarchy is preserved but the Managed Plans CTA loses visual prominence in the collapsed menu. |
| **All routes accessible** | All identified routes (/, /about, /services, /work, /pricing, /insights, /portal-preview, /contact, /website-check, /express, /service-areas, industry pages) are accessible through navigation. |
| **Footer secondary navigation** | The footer provides useful secondary navigation with Explore (About, Services, Work, Pricing, Managed Plans, Contact), Resources (Insights, Industry index, FAQ, hosting, maintenance), Service areas (province/city pages), and Legal/contact. |

**Recommendation:** The navigation hierarchy is functional. The Managed Plans primary CTA is better positioned on the homepage than in the header nav. Consider whether "Insights" and "Client Support" should remain in the main nav or move to the footer to reduce crowding.

### Footer Analysis (`components/site-footer.tsx`)

**Footer Grids:**

1. **Explore:** About Us, Services, Work, Pricing, Managed Website Plans, Contact
2. **Resources:** Insights, Website design by industry, FAQ, Website hosting, Website maintenance, Free website check
3. **Service areas:** All provinces and cities (Ekurhuleni, Johannesburg, Pretoria, Cape Town, Durban, etc.) + South Africa overview
4. **Legal & contact:** Privacy policy, Terms of service, Cookie policy, WhatsApp chat

**Assessment:** The footer provides excellent secondary navigation. It avoids competing with the main nav while giving visitors multiple routes to important pages. The service-area grid is comprehensive but could be overwhelming on mobile; consider progressive disclosure.

---

## 3. Route Inventory

| Route | Actual Page Title | Page Type | Primary Audience | Main Purpose |
|-------|------------------|-----------|------------------|--------------|
| `/` | Homepage | Home/sales conversation | Established SA service businesses | Primary sales conversation; earn trust, offer clear next step |
| `/about` | About the studio | About | Prospects evaluating fit | Story, philosophy, how we work, team identity |
| `/services` | Website design, development, hosting and support | Service hub | Prospects comparing service options | Present service cards with benefits and next steps |
| `/work` | Built for real businesses | Portfolio | Prospects assessing fit/capability | Showcase client previews (not performance case studies) |
| `/pricing` | Website packages and pricing | Pricing | Prospects comparing package scopes | Present package options |
| `/express` | SihleB Managed Website Plans | Commercial decision page | Prospects considering monthly subscription | Explain Express vs Essential, monthly terms, scope, allowances |
| `/contact` | Tell us what you're looking to build | Contact/enquiry | All prospects | Capture enquiries with service/package selection |
| `/faq` | Website design, hosting and support FAQs | FAQ | Prospects with common objections | Answer practical questions about timing, pricing, support |
| `/industries` | Website design for selected industries | Industry index | Prospects in specific sectors | Browse industry-specific website planning |
| `/industries/[slug]` | Individual industry page | Industry detail | Prospects in specific industry | Service + project previews + FAQs |
| `/website-check` | Free Website Check & SEO Audit | Lead generation tool | Prospects assessing their website | Automated preliminary technical + UX check |
| `/portal-preview` | Client Support (portal) | Support service | Existing clients | Get help with website updates, problems, new content |
| `/service-areas` | Service areas across South Africa | Service-area index | Prospects wanting geographic clarity | Describe remote coverage, province/city pages |
| `/web-design-[province]` | Province-level service area page | Service-area detail | Prospects in that province | Remote coverage + city references + FAQs |
| `/web-design-[city]` | City-level service area page | Service-area detail | Prospects in that city | Remote service coverage, no office claim |
| `/insights/[slug]` | Insight article | Resource | Prospects seeking educational content | SEO, launch timing, pricing, ongoing care articles |

**Missing/Unclear Routes:** None critical — all important pages exist.

**Overlapping/Unclear:** "Insights" and "Resources" in footer both link to industry planning and articles; slight overlap but clear enough distinction.

---
## 4. Homepage Audit — Complete Sales Conversation

### 1. Hero
✅ Strengths:
- Approved headline: "Your Website Should Make You Money—Not Just Look Pretty."
- Sub-copy clearly states: "We design and custom-build professional websites, then provide managed hosting, Website Care and ongoing support for established South African service businesses."
- South African audience acknowledged ("established South African service businesses")
- Primary CTA: "Explore Managed Website Plans → /express"
- Essential R950/month recommendation displayed prominently
- Secondary "See Client Work → /work" link

✅ Verdict: PASS — hero effectively earns trust, answers questions, and provides a clear next step. Above the fold on mobile and desktop is adequate.

### 2. Three Quick Customer Outcomes
❓ Not explicitly sectioned — the homepage does not have a dedicated "three quick outcomes" section. The closest elements are:
- The hero sub-copy ("Help your customers trust your business, understand your services and get in touch")
- The "A better-supported website" section with challenges and responses
- The "Thoughtfully designed. Custom built. Looked after." bento section

⚠️ Recommendation: Consider adding a concise three-outcomes section (e.g., "Professional design, Managed hosting with care, Ongoing support") to immediately communicate practical benefits. Avoid generic adjectives.

### 3. Trust/Stat Strip
✅ Current trust signal:
- Google Business Profile screenshot showing 5.0/5 rating
- "2 Google reviews" attribution with link to reviews
- Company registration date: 2023 (not turned into an invented experience claim)

⚠️ Verification needed: The Google Reviews component (`components/google-reviews.tsx`) currently shows "No published reviews are currently available" — this contradicts the homepage's "2 Google reviews" claim. The Google Reviews section needs to be reconciled.

The company registration date is 2023, but do not turn it into an invented experience-duration claim. — The homepage does not claim years of experience, so this is fine.

✅ Verdict: Partially PASS — the trust signal is accurate and attributed to Google, but the Google Reviews component needs to be updated to show the actual 2 reviews rather than "No published reviews are currently available."

### 4. Customer Problems
✅ Addressed problems (via "Common website frustrations—and a practical way forward" section):
- "The website does not feel trustworthy." — Responded with "A professional, custom-built presentation of the business."
- "Nobody maintains or looks after it." — Responded with "Managed hosting, Website Care and ongoing support."
- "The previous developer is no longer available." — Responded with "Clear communication with the people looking after the website."

⚠️ Language: Uses respectful language as required.

✅ Verdict: PASS — three key customer problems are identified and addressed with SihleB solutions.

### 5. SihleB Solution and Benefits
✅ Services presented:
- Website design
- Custom development
- Managed hosting
- Website Care
- SEO and optimisation

⚠️ Benefit vs feature distinction: The page lists features but could more explicitly distinguish customer benefits from technical features. For example:
- "Managed hosting" is a feature; the benefit is "your website is always up-to-date and secure without you having to manage it."
- "SEO and optimisation" is a feature; the benefit is "your business gets found by customers searching online."

The "Connected services" section (role 6) addresses this more explicitly.

✅ Verdict: PASS — services are presented, but benefit-language could be strengthened in places.

### 6. Connected Services
✅ Presentation of connected services (via HomepageBento component):
- Website strategy and design
- Custom website development
- Managed hosting
- Website Care and maintenance
- SEO and optimisation

✅ Each service communicates customer benefit and links to existing relevant pages where appropriate (e.g., hosting page, maintenance page).

✅ "Every SihleB website is custom built by us — not a downloaded theme or a template we reskin." — Strong trust signal.

✅ Clear scope and expectations — the bento section explains how services work together.

✅ Verdict: PASS — connected services are well-presented with benefit-focused copy.

### 7. Short Reviews
⚠️ Current state:
- Homepage shows "5.0/5 · 2 Google reviews" with linked Google reviews
- Google Reviews component (`components/google-reviews.tsx`) shows "No published reviews are currently available"

❌ Inconsistency: The homepage claims 2 Google reviews, but the Google Reviews component indicates no published reviews are available. This needs reconciliation.

⚠️ Do not fabricate a third review or create fictional excerpts. — Confirmed, no fictional reviews will be recommended.

✅ Recommendation: Present the two genuine Google reviews honestly. Either:
- Update the Google Reviews component to display the two actual reviews (screenshots or excerpts from the Google Business Profile), or
- Change the homepage trust strip to simply "5.0/5 from Google Reviews" without specifying a count, or
- Link to the Google reviews page and display a testimonial quote from one of the two real reviews

✅ Verdict: FIX REQUIRED — inconsistency between homepage claim and reviews component.

### 8. Why SihleB
✅ Assessed elements:
- Customer relevance: "Based in Gauteng · Serving South Africa remotely" — clear scope
- Correct company identity: "SihleB Digital Studio, a division of NMAS Innovations (Pty) Ltd" — displayed in footer and hero
- Custom-built website positioning: "Every SihleB website is custom built by us — not a downloaded theme or a template we reskin." — stated in bento section
- How the business works: "From requirements to a supported launch" philosophy section
- Clear scope and expectations: Defined plan types (Essential, Express, Launch, Growth, Signature)
- Genuine confidence signals: Google rating, custom-built positioning, direct communication philosophy

✅ Verdict: PASS — "Why SihleB" section is genuine and avoids generic bragging.

### 9. Strong Project or Testimonial Proof
✅ Existing project work used:
- Project showcase limited to 5 projects (Spot Inverter Repairs, Travel Class SA, Eclipse Power Energy, Lolly Beauty Bar, Armstrong SVT)
- NMAS Innovations internal project
- Each project linked to its actual destination with clear label ("Client website preview" or "Internal project preview")
- No invented results, customer statements, technologies, or before-and-after evidence

⚠️ Depth limitation: Project previews are surface-level (screenshots + destination link). No deep case studies with results, customer quotes, or detailed process descriptions. This is acceptable given the "portfolio preview" nature of the site.

✅ Verdict: PASS — existing project previews are used honestly without fabrication.

### 10. Service Coverage
✅ Clear communication:
- "Based in Gauteng · Serving South Africa remotely" — displayed in hero bottom bar and footer
- No artificial local-service claims
- No unsupported physical service locations
- Service-area pages describe remote coverage only

✅ Verdict: PASS — service coverage is clearly and accurately communicated.

### 11. What Happens Next
✅ Approved sequence accurately presented:
1. Enquire and agree on the appropriate plan and scope
2. Customer supplies required content and information; SihleB builds the website
3. The website launches and SihleB continues managing it while the managed plan is active

✅ Presented in the "A clear process" section and reinforced in the FAQ.

✅ Verdict: PASS — customer journey is explained accurately.

### 12. Main Conversion CTA
✅ Primary CTA: "Explore Managed Website Plans → /express" — appears multiple times above the fold and in the final conversion section.

✅ Essential recommended: "Essential — R950/month · Recommended starting point" — displayed in hero and plan cards.

✅ Once-off packages: "Prefer a conventional project? See website packages" — quiet alternative in the final section.

✅ Verdict: PASS — primary CTA is consistent and aligned with commercial strategy.

## 6. Services Page and Individual Service Pages

### `/services` Assessment
✅ Strengths:
- Presents one useful card per actual service (7 services total):
  1. Website design and redesign
  2. Web development
  3. E-commerce websites
  4. Hosting, maintenance and business email
  5. SEO and website optimisation
  6. Custom software and web applications
- Each card has: clear service name, customer benefit, brief explanation, relevant destination (/contact with pre-filled service), appropriate next step ("Discuss this service")
- Service structured data (ItemList) for SEO
- Clear "Choose a starting point" section linking to pricing and industry pages
- Clear delivery timeline (3–5 days for eligible projects)
- Gauteng/remote scope clarification

✅ Verdict: PASS — `/services` is a short, useful service hub that presents one card per actual service.

### Individual Service Pages
No individual service-specific pages exist beyond the `/services` hub. Service cards on `/services` link to `/contact?service=...` with pre-filled service category.

⚠️ Recommendation: Consider whether dedicated service pages would add value. Given the current traffic patterns and the fact that service descriptions are already concise on the `/services` hub, creating thin service pages by copying structure and replacing service names is not recommended. If a particular service generates significant enquiry volume, a dedicated page could be justified.

### 13. FAQ
✅ Homepage FAQ (5 questions):
- Difference between Essential and Express
- Whether SihleB websites are custom built
- Who supplies website content
- Whether hosting and business email are included
- Whether monthly changes and support are unlimited (answer: No, defined allowances)

✅ Relevance: Answers remaining objections without repeating the entire Managed Plans page.

✅ Consistency: Answers are consistent with current approved terms.

✅ Verdict: PASS — FAQ is relevant, clear and consistent.

## 9. Final Assessment

### Overall Audit Score: 8.5/10

### Strengths (what the website does brilliantly)
1. **Independent page design** — Every important page works independently without assuming homepage navigation. Visitors arriving from search engines or referrals will find clear offers and next steps.
2. **Honest positioning** — No invented results, customer counts, satisfaction rates, or performance figures. The website explicitly states what it does and does not claim.
3. **Clear commercial strategy alignment** — The Essential → R950/month recommendation, Express vs. Essential distinction, and monthly-plan structure are consistently presented across all pages.
4. **South African market focus** — Language, references, and service-area pages are tuned to the SA market without generic international assumptions.
5. **Transparent process** — The three-step customer journey (enquire → build → launch/manage) is clearly explained everywhere.
6. **Trust signals that are actually verifiable** — Google Business Profile rating (5.0/5), company registration, custom-built positioning, real project previews with actual destinations.
7. **Mobile-usable navigation** — The mobile menu preserves the link hierarchy and the Managed Plans CTA remains accessible.

### Areas for Improvement (top priorities)
1. **Reconcile Google reviews discrepancy** — Homepage "5.0/5 · 2 Google reviews" vs. Google Reviews component "No published reviews currently available." This is the most visible inconsistency and should be fixed before the site goes to a wider audience.
2. **Consider header streamlining** — The main navigation has 10+ links. Moving "Insights" and "Client Support" to the footer would reduce crowding and give Managed Plans more space.
3. **Strengthen benefit-language in a few spots** — Opportunities to more explicitly translate features into customer benefits without overpromising.

### Consolidation Recommendation
**No consolidation needed.** The website's route structure is logical, each page type serves a distinct audience, and there are no significant duplicates or thin pages.

### Implementation Readiness
The audit is complete as a READ-ONLY assessment. No implementations were made during this phase. All recommendations are provided separately for the owner to prioritize and implement.

---
*End of Audit Report*

## 8. SEO and Search-Intent Concerns

### Homepage SEO
- **Title:** "Web Design, Development and Hosting | SihleB Digital Studio" — includes primary service vertical
- **Description:** "Managed website plans for established South African service businesses, with custom website design, hosting, Website Care and ongoing support." — aligned with search intent for "managed website plans South Africa"
- **Keyword alignment:** The page targets "managed website plans," "custom website design," "website hosting," "Website Care" — all relevant to the target market.
- **Search intent match:** The hero headline "Your Website Should Make You Money—Not Just Look Pretty." directly addresses the prospect's likely concern (website as a business asset, not just an expense). Well-aligned.

### /express SEO
- **Title:** "Managed Website Plans in South Africa" — good primary keyword
- **Description:** Consistent with homepage, matches "managed website plans," "website subscription," "R450/month website" searches

### /services SEO
- **Title:** "Web Design, Development and Hosting | SihleB Digital Studio" (from layout.tsx) — same as homepage, which is appropriate for a service hub
- **Description:** From static page metadata — "SihleB brings website design, development, hosting and support together."
- **Search intent:** Matches "website design services," "web development pricing," "hosting maintenance."

### Industry Pages SEO
- Each industry page has a unique title, description, and H1 tailored to the industry.
- Portfolio links labeled as "website preview" not "performance case study" — avoids SEO risk from claimed results.
- FAQ structured data on each industry page addresses common questions.

### Service-Area Pages SEO
- Each province/city page has unique content describing remote coverage.
- No "hidden" local-office claims — all pages explicitly state remote service only.
- Good internal linking structure.

### General SEO Concerns
- No page should assume visitors read the homepage — each page must work independently. **Verification:** Most pages (industry pages, service-area pages, /express, /services) include sufficient context to work independently. The core offer is always present.
- Meta descriptions are consistent across homepage and /express, which is good for brand coherence but could be varied for each page's specific focus.
- No invented performance figures, rankings, or business results anywhere in the codebase — excellent for SEO compliance and trust.

## 7. Summary of Keep / Improve / Consolidate / Remove Recommendations

### Keep (already working well)
- Hero headline and primary CTA
- Three customer problems identified and addressed
- Trust/stat strip (reconcile Google reviews inconsistency)
- Connected services bento section
- Custom-built positioning
- Service coverage statement (Gauteng + remote South Africa)
- Customer journey ("what happens next")
- Main CTA consistency
- FAQ accuracy
- /express plan comparison
- /services hub structure
- Industry pages with honest preview labeling
- Service-area pages with remote-coverage only claims
- Legal/privacy/terms pages with accurate South African business details
- Google Business Profile 5.0/5 rating attribution

### Improve (priority fixes)
1. **Google Reviews inconsistency** — Homepage "5.0/5 · 2 Google reviews" vs. Google Reviews component "No published reviews currently available." Reconcile by either updating the Google Reviews component to display the two actual reviews, or adjusting the homepage trust strip to avoid a specific review count if evidence isn't immediately displayable.

2. **Consider header streamlining** — The main navigation has 10+ links. Moving "Insights" and "Client Support" to the footer would reduce crowding and give Managed Plans more visual weight.

3. **Strengthen benefit-language in a few spots** — While not generic or unsupported, some feature descriptions could more explicitly translate features into customer benefits without overpromising.

### Consolidate (no action needed)
- No pages identified for consolidation. The current route structure is logical, each page serves a distinct purpose.

### Remove (not applicable)
- No content identified for removal. All existing content serves a purpose, even if some areas could be enhanced.

## 5. Managed Website Plans Page (`/express`) Audit

### Overview
The `/express` page is the primary commercial decision page for the entry-level monthly plan. It must independently earn trust, answer customer questions, and provide a clear next step — since visitors can arrive directly from search engines or referrals.

### What's Working Well

| Aspect | Assessment |
|--------|------------|
| **Plan suitability** | Clearly explains who Express is for: businesses wanting a fixed-scope, one-page website |
| **Express vs Essential difference** | Clearly distinguished: Express = fixed-scope, single-page, in-house layout; Essential = custom design/built, hosted, monthly improvements/designer access |
| **Why Essential recommended** | Shown as "Recommended" card with "Essential — R950/month · Recommended starting point" |
| **Custom-built positioning** | "Custom built on SihleB's in-house layout. Personalised with your logo, colours, copy and photos — not a bought template." |
| **What's included** | SSL, daily backups, one consolidated revision round, WhatsApp and email links, mobile-ready |
| **Monthly allowances** | Acknowledged as "defined allowances, not unlimited" (though specific quantities not stated, which is honest) |
| **Customer-supplied content** | Clearly stated: "Website content and copywriting are supplied by the client" |
| **Domain inclusion** | ".co.za domain included while subscription is active" |
| **Delivery timeframes** | Honest: "1–2 days once payment and all required content are received" |
| **Refundable commitment deposit** | "Refundable commitment deposit equal to one month's subscription required before development begins" |
| **Monthly payment arrangements** | "Ongoing monthly subscription collected automatically by debit order, subject to approved payment mandate" |
| **Cancellation/suspension/handover** | Terms "agreed up front" — no invented terms, acknowledges deposit refundability |
| **What happens after submitting an enquiry** | "We respond within one business day; WhatsApp also available" |

### Areas for Improvement

| Aspect | Issue | Recommendation |
|--------|-------|----------------|
| **Essential scope detail** | The Express page mentions Essential briefly but doesn't explain Essential's full scope (monthly improvements, designer access, defined allowances) in depth. | Add a concise Essential benefit summary on the Express page, or link clearly to the Essential plan details. |
| **Launch/Growth/Signature pricing** | Page mentions "Launch and Growth are available monthly with scope agreed; Signature is custom" but doesn't display prices. | Consider whether price transparency is needed, or keep as "monthly plan available" without specific figures (current approach is honest). |
| **Refundable deposit** | The term "refundable commitment deposit" is used but the exact conditions (under what circumstances it's refunded) are not detailed. | Ensure the deposit refund terms are clearly stated or linked to the pricing page terms. |
| **Business email** | "Business email is included while your subscription is active" — but the actual email service and setup are not explained. | Add a brief note about business email being set up with the .co.za domain. |
| **Copywriting/design fees** | "Copywriting or logo design is not included in the fixed scope" — good, but could specify that SihleB can arrange this at additional cost. | Add: "Copywriting or logo design can be arranged at an additional cost — discuss with us." |

### Verification
All facts verified against the actual `/express` page source. No invented allowance quantities, Launch/Growth prices, or legal terms found.

### Inconsistencies with Homepage
- Homepage shows "5.0/5 · 2 Google reviews" but the Express page's Google Reviews component (imported from `components/google-reviews.tsx`) shows "No published reviews are currently available."
- Homepage hero says "Essential — R950/month · Recommended starting point" — same on Express page. Consistent.

### Final Verdict for `/express` page: **PASS** — the page independently earns trust, answers customer questions, and provides clear next steps. The only significant issue is the Google Reviews inconsistency with the homepage, which should be resolved.
