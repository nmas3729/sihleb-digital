export type LocalProject = {
  slug: string
  title: string
  category: string
  desktopPreview: string
  mobilePreview: string
  description: string
  projectType: 'client' | 'internal'
  destination: string
}

export const localProjects: LocalProject[] = [
  {
    slug: 'spot-inverter-repairs',
    title: 'Spot Inverter Repairs',
    category: 'Client website preview',
    desktopPreview: '/spot-inverter-desktop.png',
    mobilePreview: '/spot-inverter-mobile.png',
    description: 'Website preview for Spot Inverter Repairs.',
    projectType: 'client',
    destination: 'https://spotinverterrepairs.co.za/',
  },
  {
    slug: 'travel-class-sa',
    title: 'Travel Class SA',
    category: 'Client website preview',
    desktopPreview: '/images/work/travel-class-sa-desktop.webp',
    mobilePreview: '/images/work/travel-class-sa-mobile.webp',
    description: 'Website preview for Travel Class SA.',
    projectType: 'client',
    destination: 'https://travelclasssa.com/',
  },
  {
    slug: 'eclipse-power-energy',
    title: 'Eclipse Power Energy',
    category: 'Client website preview',
    desktopPreview: '/images/work/eclipse-power-energy-desktop.webp',
    mobilePreview: '/images/work/eclipse-power-energy-mobile.webp',
    description: 'Website preview for Eclipse Power Energy.',
    projectType: 'client',
    destination: 'https://eclipsepower.co.za/',
  },
  {
    slug: 'lolly-beauty-bar',
    title: 'Lolly Beauty Bar',
    category: 'Client website preview',
    desktopPreview: '/images/work/lolly-beauty-bar-desktop.webp',
    mobilePreview: '/images/work/lolly-beauty-bar-mobile.webp',
    description: 'Website preview for Lolly Beauty Bar.',
    projectType: 'client',
    destination: 'https://lollybeautybar.co.za/',
  },
  {
    slug: 'armstrong-svt',
    title: 'Armstrong SVT',
    category: 'Client website preview',
    desktopPreview: '/images/work/armstrong-svt-desktop.webp',
    mobilePreview: '/images/work/armstrong-svt-mobile.webp',
    description: 'Website preview for Armstrong SVT.',
    projectType: 'client',
    destination: 'https://armstrongsvt.co.za/',
  },
  {
    slug: 'siko-mining-services',
    title: 'Siko Mining Services',
    category: 'Client website preview',
    desktopPreview: '/images/work/siko-mining-services-desktop.webp',
    mobilePreview: '/images/work/siko-mining-services-mobile.webp',
    description: 'Website preview for Siko Mining Services.',
    projectType: 'client',
    destination: 'https://sikomining.co.za/',
  },
  {
    slug: 'nmas-innovations',
    title: 'NMAS Innovations',
    category: 'Internal project preview',
    desktopPreview: '/images/work/nmas-innovations-desktop.webp',
    mobilePreview: '/images/work/nmas-innovations-mobile.webp',
    description: 'Internal website preview for NMAS Innovations.',
    projectType: 'internal',
    destination: 'https://nmas.co.za/',
  },
]

export type LocalResource = {
  title: string
  category: string
  description: string
  paragraphs: string[]
}

export const localResources: Record<string, LocalResource> = {
  'web-design-south-africa': {
    title: 'Web Design in South Africa',
    category: 'Remote website services',
    description: 'Website design and development for South African businesses, with a clear scope, responsive build and direct working relationship.',
    paragraphs: [
      'SihleB works remotely throughout South Africa. The studio plans information structure, visual direction and the website build around each business and its customers.',
      'Projects can include custom design, development, technical SEO foundations, hosting and ongoing support. Final scope and commercial terms are confirmed before work begins.',
    ],
  },
  'web-design-ekurhuleni': {
    title: 'Web Design in Ekurhuleni',
    category: 'Gauteng / remote service',
    description: 'Remote website design and development for businesses in Ekurhuleni and across South Africa.',
    paragraphs: [
      'SihleB does not operate a physical office or branch in Ekurhuleni. Project discussions, design reviews and handovers are completed remotely.',
      'The website scope is agreed around your business, audience and practical requirements before design begins.',
    ],
  },
  'web-design-johannesburg': {
    title: 'Web Design in Johannesburg',
    category: 'Gauteng / remote service',
    description: 'Remote website design and development for businesses in Johannesburg and across South Africa.',
    paragraphs: [
      'SihleB works remotely with Johannesburg businesses. The website process is planned around agreed reviews and clear communication rather than an in-person office visit.',
      'Custom design, responsive development, hosting and support can be scoped together or separately.',
    ],
  },
  'web-design-pretoria': {
    title: 'Web Design in Pretoria',
    category: 'Gauteng / remote service',
    description: 'Remote website design and development for businesses in Pretoria and across South Africa.',
    paragraphs: [
      'SihleB provides remote website services to businesses in Pretoria and Tshwane. Location does not limit the project process or the support available after launch.',
      'The agreed scope determines the page structure, features and final written quotation.',
    ],
  },
  'web-design-cape-town': {
    title: 'Web Design in Cape Town',
    category: 'Remote service',
    description: 'Remote website design and development for businesses in Cape Town and across South Africa.',
    paragraphs: [
      'SihleB supports Cape Town businesses remotely, with project reviews and approvals coordinated online.',
      'Each build is planned around the agreed pages, content, functionality and commercial terms.',
    ],
  },
  'web-design-durban': {
    title: 'Web Design in Durban',
    category: 'KwaZulu-Natal / remote service',
    description: 'Remote website design and development for businesses in Durban, eThekwini and across South Africa.',
    paragraphs: [
      'SihleB works remotely with businesses in Durban and eThekwini. There is no claimed physical office or branch.',
      'The studio brings design, development and ongoing website support together where the project requires them.',
    ],
  },
  'web-design-gqeberha': {
    title: 'Web Design in Gqeberha',
    category: 'Eastern Cape / remote service',
    description: 'Remote website design and development for businesses in Gqeberha, Nelson Mandela Bay and across South Africa.',
    paragraphs: [
      'SihleB provides remote website project support to businesses in Gqeberha and Nelson Mandela Bay.',
      'Scope, content responsibilities, delivery and ongoing support are agreed before work begins.',
    ],
  },
  'web-design-bloemfontein': {
    title: 'Web Design in Bloemfontein',
    category: 'Free State / remote service',
    description: 'Remote website design and development for businesses in Bloemfontein, Mangaung and across South Africa.',
    paragraphs: [
      'SihleB works remotely with businesses in Bloemfontein and Mangaung. Reviews and handover do not require a physical meeting.',
      'A clear written scope establishes pages, functionality, approvals and commercial terms.',
    ],
  },
  'web-development-johannesburg': {
    title: 'Web Development in Johannesburg',
    category: 'Development',
    description: 'Responsive web development and practical integrations for Johannesburg businesses.',
    paragraphs: [
      'The development scope covers approved responsive pages and useful functionality, with performance and maintainability considered during the build.',
      'Advanced integrations and custom applications are quoted separately after requirements are confirmed.',
    ],
  },
  'ecommerce-website-design-south-africa': {
    title: 'E-commerce Website Design in South Africa',
    category: 'E-commerce',
    description: 'E-commerce website planning and development for South African retailers and growing online stores.',
    paragraphs: [
      'E-commerce projects begin with product, category, purchasing and operational requirements before the final quote is prepared.',
      'Payment, fulfilment and third-party integrations are scoped to the agreed project rather than assumed.',
    ],
  },
  'website-hosting-south-africa': {
    title: 'Website Hosting in South Africa',
    category: 'Hosting and support',
    description: 'Managed website hosting, SSL, daily backups and practical support for South African businesses.',
    paragraphs: [
      'Standalone managed hosting starts from R250 per month. Qualifying website packages include 12 months of managed hosting, with renewal at R149.99 per month after the included period.',
      'Support scope, renewals and responsibilities are confirmed before hosting begins.',
    ],
  },
  'website-maintenance': {
    title: 'Website Maintenance and Support',
    category: 'Maintenance',
    description: 'Ongoing website maintenance and practical support with scope agreed before work begins.',
    paragraphs: [
      'Maintenance is available from R450 per month, with the service scope agreed to the updates and support required.',
      'Hosting, maintenance and support can remain separate or be included together in a written arrangement.',
    ],
  },
  'seo-web-design': {
    title: 'SEO and Website Optimisation',
    category: 'SEO',
    description: 'Technical SEO foundations and website optimisation for clearer structure and search readiness.',
    paragraphs: [
      'Technical foundations can include metadata, headings, internal structure, image handling and performance-minded implementation.',
      'Search growth also depends on useful content, authority and ongoing optimisation. Rankings and sales are not guaranteed.',
    ],
  },
  'custom-software-south-africa': {
    title: 'Custom Software in South Africa',
    category: 'Custom development',
    description: 'Custom software and web application planning for South African teams.',
    paragraphs: [
      'Custom work is planned around users, workflows, data and operational requirements rather than standard website assumptions.',
      'Advanced applications, portals and integrations are scoped and quoted separately after discovery.',
    ],
  },
  'free-website-audit': {
    title: 'Website Check Status',
    category: 'Website resources',
    description: 'Website check status and practical project information for South African businesses.',
    paragraphs: [
      'A useful website review considers purpose, structure, mobile usability, technical foundations and the route to enquiry or sale.',
      'Discuss the current website and priority concerns with SihleB before requesting a project scope.',
    ],
  },
}

export type LocalInsight = {
  slug: string
  title: string
  category: string
  description: string
  date: string
  sections: {
    heading?: string
    paragraphs: string[]
    list?: string[]
  }[]
}

export const localInsights: LocalInsight[] = [
  {
    slug: 'technical-seo-foundations-and-growth',
    title: 'Technical SEO Foundations vs Ongoing Search Growth',
    category: 'SEO',
    description: 'A search-ready build removes avoidable technical barriers. It does not replace the content, authority and ongoing optimisation needed to grow visibility.',
    date: '2026-12-09',
    sections: [
      {
        paragraphs: [
          'Technical SEO foundations and ongoing search growth are related, but they are not the same service. Foundations help search engines access and understand the site. Growth work improves the site’s relevance and visibility over time through content, authority and continued optimisation.',
        ],
      },
      {
        heading: 'What foundations do at build time',
        paragraphs: [
          'SihleB includes technical SEO foundations in website builds. The work is about making the site structurally sound: pages should have clear purposes, useful headings and descriptive titles; navigation and internal links should make important content reachable; and the build should work across mobile and desktop screens.',
          'Technical checks can also include crawlability and indexability, canonical URLs where appropriate, a sitemap and robots directives, and performance basics. The exact implementation depends on the project and platform. These are prerequisites for search visibility, not a guarantee of rankings or traffic.',
          'Foundations are easier to establish while the site structure is being planned. Clear URLs and page hierarchies help both visitors and crawlers understand how the content fits together. Page-level metadata should describe the actual content rather than repeat a generic phrase across the site.',
        ],
      },
      {
        heading: 'What usually continues after launch',
        paragraphs: [
          'Search growth requires useful answers to real customer questions. That can mean researching topics, publishing or improving service pages, building relevant location content, and updating articles as products or customer needs change. It also means reviewing search data to see which pages and queries deserve attention.',
          'Authority and competition matter too. A technically sound site may still have limited visibility if competitors have more relevant content or stronger signals of trust. Earning mentions and links from relevant sources takes time and should not be replaced with shortcuts or promises of a particular ranking.',
          'Ongoing work is iterative: measure what is being found, identify gaps, make improvements, then review the effect. Search results change, businesses change, and a page that once answered a question well may need more detail or a clearer next step.',
        ],
      },
      {
        heading: 'Set expectations clearly',
        paragraphs: [
          'At launch, ask which technical items are included and which are outside the build scope. After launch, decide who will update the content, monitor search performance and make improvements. Technical foundations help search engines understand the site; ongoing work keeps its information useful to customers.',
          'Neither part guarantees a specific position in search results. A technically sound site gives search engines a better chance of understanding its pages. Regular content updates and optimisation help keep those pages relevant to customers.',
        ],
      },
    ],
  },
  {
    slug: 'website-launch-timeline',
    title: 'Why a Website Launch Takes 3–5 Days (and What Can Delay It)',
    category: 'Project planning',
    description: 'A 3–5-day delivery window is possible for eligible projects when scope, payment, content and client feedback are ready at the right time.',
    date: '2026-12-02',
    sections: [
      {
        paragraphs: [
          'For eligible business websites, SihleB works to a 3–5-day delivery window. The window starts once the agreed scope and initial payment are confirmed and the required content is ready. This is a standard timeframe for suitable projects, not a promise for every website. Larger builds, custom integrations, extra revision rounds and scope changes can take longer.',
        ],
      },
      {
        heading: 'What happens during the project',
        paragraphs: [
          'The usual stages are confirming the brief and page structure, agreeing the design direction, building the pages, adding supplied content and features, reviewing the site and completing checks before launch. Some stages can overlap, but changes to the brief can affect the schedule.',
          'We confirm what the business offers and what visitors should be able to do. That sets the page priorities, calls to action and content structure. Once you approve the brief and design direction, we build to that scope; later changes can affect timing.',
          'Before launch, we review the site on common screen sizes, test forms and links, proofread the content and confirm any required domain or hosting details.',
        ],
      },
      {
        heading: 'What can stall the schedule on the client side',
        paragraphs: [
          'Missing or changing copy can delay the project. If the final service descriptions, contact details or calls to action are not ready, the team may need to use temporary content or pause content population. Replacing placeholder text late can also affect page length and layout.',
          'Unconfirmed brand assets can hold up design and content review. Delays in getting the correct logo, images or brand files can affect the schedule, and repeatedly changing those assets can trigger another round of layout checks.',
          'Slow or split approvals make the timeline less predictable. When several stakeholders need to approve a page, identify one person to consolidate feedback and confirm decisions. Conflicting comments or long gaps between review rounds can delay progress.',
          'Unavailable access or decisions can also stall setup. Domain records, analytics accounts, form destinations and third-party service credentials may be needed for setup and testing. Confirm who can provide them and when.',
        ],
      },
      {
        heading: 'How to keep the project on schedule',
        paragraphs: [
          'Appoint a decision-maker, gather final copy and brand assets early, and send feedback as one consolidated response by the agreed review date. Flag any functionality that depends on an external provider before the build begins. If something is not ready, agree whether it should delay launch or move to a later phase.',
          'Clear scope and timely inputs do not remove every risk, but they help the project stay on schedule. The 3–5-day window assumes the agreed work can move through review and approval without extended pauses. If requirements, content or scope change, the delivery estimate should be reviewed and agreed again.',
        ],
      },
    ],
  },
  {
    slug: 'custom-build-or-template',
    title: 'Custom Website or Template: When Each Makes Commercial Sense',
    category: 'Website planning',
    description: 'A custom build allows more control over page structure. A fixed layout can suit a narrower brief with clear limits on pages and features.',
    date: '2026-11-25',
    sections: [
      {
        paragraphs: [
          '“Custom” and “template” describe different ways of building a website. The right option depends on the pages and features you need, how much flexibility matters and what you can invest now.',
        ],
      },
      {
        heading: 'When a fixed layout can make sense',
        paragraphs: [
          'A fixed-layout site starts with a predefined structure. The section order and interaction patterns are largely set in advance; the business supplies its brand, copy and imagery. Fewer design decisions can make a small, well-defined project more predictable.',
          'This can suit a new business with a small amount of content and no unusual functionality. The layout is less flexible: extra pages, layout changes or custom components may need a separate project.',
          'SihleB Express is a separate, fixed-scope offer built on an in-house SihleB layout, not a third-party theme. It is for a one-page website with a fixed section order, grid and navigation. The logo, colours, typography, supplied copy, photos and contact links are personalised.',
        ],
      },
      {
        heading: 'When a custom build is worth it',
        paragraphs: [
          'A custom build can suit a business with several services, different audiences or specific requirements for how visitors find information and enquire. Pages and layouts are planned around the content and business priorities rather than a fixed structure.',
          'It can also suit projects that need custom enquiry handling, analytics and lead tracking, e-commerce or third-party API integrations. These features need to be included in the agreed scope; “custom” does not mean every idea is included without limit.',
          'SihleB’s studio packages are designed and built from scratch. Their starting prices range from R7,700 for Essential to R32,000+ for Signature, with Launch at R13,700 and Growth at R18,500. The right tier depends on the agreed page count, layouts, functionality and strategic work.',
        ],
      },
      {
        heading: 'Make the decision against the brief',
        paragraphs: [
          'Before choosing, list the pages, features and content you need at launch, then note what can wait. If your brief fits a fixed one-page structure, SihleB Express may be suitable. If you need a different structure or more involved functionality, a custom build gives us room to plan for it.',
          'Compare the included scope, limitations and post-launch options as well as the price. Choose a scope that meets the business’s needs now, and ask what it would take to add pages or features later.',
        ],
      },
    ],
  },
  {
    slug: 'website-cost-south-africa',
    title: 'What Actually Drives Website Cost for South African Businesses?',
    category: 'Website pricing',
    description: 'Page count matters, but scope, content, integrations and the decisions required to launch also affect a website quote.',
    date: '2026-11-18',
    sections: [
      {
        paragraphs: [
          'Website prices are difficult to compare when the scope is unclear. One quote may cover a few pages and a simple enquiry form. Another may include more content, custom integrations or e-commerce. Page count matters, but it does not describe the whole project.',
          'At SihleB Digital Studio, the published starting points are R7,700 for Essential, R13,700 for Launch, R18,500 for Growth, and R32,000+ for Signature. They are different levels of scope, not four names for the same deliverable.',
        ],
      },
      {
        heading: 'What changes the scope',
        paragraphs: [
          'Page count and content structure matter. A five-page site and a twenty-page site require different planning, design and content population. A page with a clear purpose and supplied copy is also different from a page that needs a new information structure or a complex interactive journey.',
          'Design and page structure also affect scope. Essential includes a custom design and a mobile-ready layout for up to five pages. Launch adds custom page layouts for up to ten pages. Growth supports up to twenty pages with conversion-focused structure. Signature includes project-specific UX planning and a custom design system.',
          'Functionality influences the work. WhatsApp and direct email links let visitors contact you. An API-connected enquiry form, analytics and lead tracking, e-commerce or a third-party API integration require additional development and testing. For Essential, a custom API contact form is an optional add-on rather than part of the base scope.',
          'Readiness and coordination affect how efficiently a project can move. Final copy, images, brand assets, decision-makers and access to required services all matter. Delayed inputs can extend the calendar even when the technical scope is unchanged.',
        ],
      },
      {
        heading: 'How the four starting points differ',
        paragraphs: [
          'These packages have different page limits, functionality and levels of strategic work:',
        ],
        list: [
          'Essential — R7,700: up to five pages, custom design, a mobile-ready layout and WhatsApp plus direct email links.',
          'Launch — R13,700: up to ten pages, custom page layouts, foundational SEO and a custom API-connected enquiry form with WhatsApp.',
          'Growth — R18,500: up to twenty pages, conversion-focused structure, analytics and lead tracking, speed tuning, and custom API enquiry forms.',
          'Signature — R32,000+: project-specific UX planning, a custom design system, e-commerce or third-party API integrations and priority technical support. The final scope is agreed for the project.',
        ],
      },
      {
        heading: 'What to ask before comparing quotes',
        paragraphs: [
          'Ask what the build includes, what you need to supply, how custom features are scoped and what support is available after launch. Compare the work and responsibilities, not just the headline price. Choose a scope that meets the business’s needs now, and ask what it would take to add pages or features later.',
          'Qualifying website packages include three business email accounts for the first 12 months. After the first year, business email renews at R35.99 per mailbox per month (three mailboxes: R107.97 per month).',
        ],
      },
    ],
  },
]
