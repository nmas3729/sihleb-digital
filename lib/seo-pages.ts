export type ServiceAreaPlace = {
  name: string
  href?: string
}

export type ServiceAreaPageContent = {
  slug: string
  name: string
  level: 'province' | 'city'
  parent?: { name: string; slug: string }
  h1: string
  description: string
  intro: string
  focusHeading: string
  focusCopy: string
  businessExamples: string[]
  priorities: { heading: string; body: string }[]
  places?: ServiceAreaPlace[]
  faqs: { question: string; answer: string }[]
}

export const serviceAreaPages: ServiceAreaPageContent[] = [
  {
    slug: 'web-design-gauteng',
    name: 'Gauteng',
    level: 'province',
    h1: 'Website design for businesses in Gauteng',
    description: 'Remote website design and development for Gauteng businesses, including Johannesburg, Pretoria and Ekurhuleni.',
    intro: 'SihleB Digital Studio is based in Gauteng and works remotely with businesses across the province. This province page brings together the service-area information and links to the existing Johannesburg, Pretoria and Ekurhuleni pages.',
    focusHeading: 'Make it easy for Gauteng customers to find the right next step.',
    focusCopy: 'Businesses serving more than one municipality can use their website to explain where they work, what they offer and how customers can request information. The right page structure depends on the actual services and locations a business supports; separate location pages are useful only when they provide distinct information.',
    businessExamples: ['Local service providers and trades', 'Professional and business services', 'Retailers and online stores'],
    priorities: [
      { heading: 'Describe real coverage', body: 'Name the areas a business actually serves and explain whether work is on-site, delivered, or provided remotely.' },
      { heading: 'Give services a clear structure', body: 'Organise service information so visitors can understand the offer without having to search through unrelated pages.' },
      { heading: 'Make contact straightforward', body: 'Use a clear enquiry route and explain what information is useful before a customer gets in touch.' },
    ],
    places: [
      { name: 'Johannesburg', href: '/web-design-johannesburg' },
      { name: 'Pretoria', href: '/web-design-pretoria' },
      { name: 'Ekurhuleni', href: '/web-design-ekurhuleni' },
      { name: 'Tshwane' },
      { name: 'Vanderbijlpark' },
    ],
    faqs: [
      { question: 'Does SihleB work with businesses across Gauteng?', answer: 'Yes. SihleB is based in Gauteng and coordinates website projects remotely across the province. The city pages describe service coverage, not separate offices or branches.' },
      { question: 'Can one website explain services in several Gauteng areas?', answer: 'Yes. The site structure can describe the real service area and distinguish services or locations where that helps customers. The scope is agreed before work begins.' },
    ],
  },
  {
    slug: 'web-design-limpopo',
    name: 'Limpopo',
    level: 'province',
    h1: 'Website design for businesses in Limpopo',
    description: 'Remote website design and development for businesses serving Polokwane, Tzaneen, Makhado and other parts of Limpopo.',
    intro: 'SihleB works remotely with businesses in Limpopo, including those based in Polokwane, Tzaneen, Makhado and Thohoyandou. Project reviews, approvals and handover are arranged online; this page does not indicate a local office.',
    focusHeading: 'Help customers understand where and how you work.',
    focusCopy: 'For a business serving customers across a wide area, a useful website can clarify service boundaries, delivery or travel arrangements, and the best way to request a quote. The same principle applies to a single-town business: make the offer and next step specific rather than adding pages that repeat the same information.',
    businessExamples: ['Agriculture-related suppliers and services', 'Tourism and accommodation businesses', 'Retail, trade and professional services'],
    priorities: [
      { heading: 'Set clear service boundaries', body: 'State which towns or areas are genuinely covered and whether travel or delivery affects the service.' },
      { heading: 'Explain the offer in plain language', body: 'Describe products or services, who they are for and what a customer can expect after making contact.' },
      { heading: 'Keep the enquiry path usable on mobile', body: 'Make contact details and the next step easy to find for people browsing on a phone.' },
    ],
    places: [
      { name: 'Polokwane' },
      { name: 'Tzaneen' },
      { name: 'Makhado' },
      { name: 'Thohoyandou' },
    ],
    faqs: [
      { question: 'Does SihleB have an office in Limpopo?', answer: 'SihleB is based in Gauteng and provides remote website services to businesses across South Africa. No Limpopo office or branch is represented on this page.' },
      { question: 'Can my website describe service coverage across several Limpopo towns?', answer: 'Yes. The agreed pages can explain the locations a business actually serves and how its service or delivery works in each area.' },
    ],
  },
  {
    slug: 'web-design-mpumalanga',
    name: 'Mpumalanga',
    level: 'province',
    h1: 'Website design for businesses in Mpumalanga',
    description: 'Remote website design and development for businesses in Mbombela, eMalahleni, Middelburg, Secunda and Mpumalanga.',
    intro: 'SihleB Digital Studio works remotely with Mpumalanga businesses, including those in Mbombela (Nelspruit), eMalahleni, Middelburg and Secunda. The process is planned online around the pages, content and functionality agreed for each project.',
    focusHeading: 'Show the difference between your services, locations and next steps.',
    focusCopy: 'A business website can help customers compare services, understand where work is available and find the right contact route. This is useful whether a company serves one town, several locations or customers throughout South Africa. Content should reflect the business rather than make broad claims about the province.',
    businessExamples: ['Industrial and trade services', 'Agriculture-related businesses', 'Tourism, retail and professional services'],
    priorities: [
      { heading: 'Separate distinct services', body: 'Use clear page sections or pages when different audiences need different information.' },
      { heading: 'Be precise about locations', body: 'List only places where the business currently serves customers; do not imply a branch or office where none exists.' },
      { heading: 'Support a practical enquiry', body: 'Tell visitors what details to provide and what the next step in the conversation will be.' },
    ],
    places: [
      { name: 'Mbombela / Nelspruit' },
      { name: 'eMalahleni' },
      { name: 'Middelburg' },
      { name: 'Secunda' },
    ],
    faqs: [
      { question: 'Can SihleB work remotely with a business in Mpumalanga?', answer: 'Yes. Briefing, design reviews and handover can be coordinated online. The project scope and any required client inputs are agreed before work begins.' },
      { question: 'Should every town have its own page?', answer: 'Only when a page can provide genuinely useful, location-specific information. A clear service-area section is often better than multiple pages with repeated copy.' },
    ],
  },
  {
    slug: 'web-design-northern-cape',
    name: 'Northern Cape',
    level: 'province',
    h1: 'Website design for businesses in the Northern Cape',
    description: 'Remote website design and development for businesses serving Kimberley, Upington, Kathu and the Northern Cape.',
    intro: 'SihleB provides remote website design and development for businesses in the Northern Cape, including Kimberley, Upington, Kathu and Kuruman. Work is coordinated online, with project scope and content responsibilities agreed before the build.',
    focusHeading: 'Make distance, service coverage and availability clear.',
    focusCopy: 'When customers may be spread across different towns, a website should explain where a service is available and how people can arrange delivery, a visit or a consultation. Avoid suggesting a local presence unless the business can substantiate it; clear, accurate service information is more useful.',
    businessExamples: ['Mining and industrial suppliers or services', 'Agriculture-related businesses', 'Tourism, retail and local professional services'],
    priorities: [
      { heading: 'Explain how service is delivered', body: 'Set expectations about travel, site visits, delivery or remote appointments where those details matter.' },
      { heading: 'Keep important information easy to scan', body: 'Use direct descriptions, useful headings and contact options that work well on mobile.' },
      { heading: 'Build pages around customer questions', body: 'Prioritise information about capability, service availability and the next step instead of repeating location keywords.' },
    ],
    places: [
      { name: 'Kimberley' },
      { name: 'Upington' },
      { name: 'Kathu' },
      { name: 'Kuruman' },
    ],
    faqs: [
      { question: 'Does this service-area page mean SihleB has a Northern Cape office?', answer: 'No. SihleB works remotely with businesses across South Africa and does not claim a Northern Cape office or branch.' },
      { question: 'Can a website help explain services delivered over a large area?', answer: 'Yes. A project can make service boundaries, delivery or travel arrangements and enquiry steps clear, based on the business’s actual operations.' },
    ],
  },
  {
    slug: 'web-design-north-west',
    name: 'North West',
    level: 'province',
    h1: 'Website design for businesses in North West',
    description: 'Remote website design and development for businesses in Rustenburg, Mahikeng, Potchefstroom, Klerksdorp and North West.',
    intro: 'SihleB works remotely with businesses in North West, including Rustenburg, Mahikeng, Potchefstroom and Klerksdorp. Projects are planned around each organisation’s audience and requirements rather than a fixed location-page template.',
    focusHeading: 'Present your capabilities and service area with useful detail.',
    focusCopy: 'A contractor, supplier or professional practice may need to explain its work, the customers it serves and the locations it covers. A focused website can answer those questions and direct visitors to a relevant enquiry route without claiming local offices or unsupported project results.',
    businessExamples: ['Construction, trade and property services', 'Mining-related suppliers and services', 'Retail and professional businesses'],
    priorities: [
      { heading: 'Describe capability accurately', body: 'Use current services, products and credentials that the business can verify.' },
      { heading: 'Help customers assess fit', body: 'Show the information people need before they request a quote or arrange a conversation.' },
      { heading: 'Use location pages selectively', body: 'A province page can summarise genuine coverage; additional pages should answer distinct local questions.' },
    ],
    places: [
      { name: 'Rustenburg' },
      { name: 'Mahikeng' },
      { name: 'Potchefstroom' },
      { name: 'Klerksdorp' },
    ],
    faqs: [
      { question: 'Can a North West business work with SihleB without in-person meetings?', answer: 'Yes. SihleB works remotely and can coordinate briefing, design feedback and handover online.' },
      { question: 'Can a site support both local and national customers?', answer: 'Yes. Content can distinguish local service coverage from services available nationally, where that reflects the business’s actual offer.' },
    ],
  },
  {
    slug: 'web-design-western-cape',
    name: 'Western Cape',
    level: 'province',
    h1: 'Website design for businesses in the Western Cape',
    description: 'Remote website design and development for businesses in Cape Town, Stellenbosch, George and across the Western Cape.',
    intro: 'SihleB works remotely with businesses across the Western Cape, including Cape Town, Stellenbosch, Paarl and George. The existing Cape Town page covers that city specifically; this province page describes the wider remote service area.',
    focusHeading: 'Connect regional discovery with a clear business next step.',
    focusCopy: 'A website for a regional business can bring its services, products and customer information together while making genuine coverage clear. Tourism, accommodation, retail and professional businesses may have different content needs, so page structure should follow the actual offer rather than assume one local market.',
    businessExamples: ['Tourism and accommodation businesses', 'Retailers and online stores', 'Professional and local services'],
    priorities: [
      { heading: 'Clarify availability', body: 'Explain booking, delivery or service options only where they are part of the business’s current offer.' },
      { heading: 'Make the content easy to navigate', body: 'Use page titles and sections that distinguish locations, products or services when customers need that distinction.' },
      { heading: 'Connect province and city information', body: 'Link to a city page only where it adds specific information; the Cape Town page is available for city-level details.' },
    ],
    places: [
      { name: 'Cape Town', href: '/web-design-cape-town' },
      { name: 'Stellenbosch' },
      { name: 'Paarl' },
      { name: 'George' },
    ],
    faqs: [
      { question: 'Is the Cape Town page the same as the Western Cape page?', answer: 'No. The Western Cape page describes province-wide remote coverage. The Cape Town page focuses on businesses in that city.' },
      { question: 'Can SihleB work remotely with a Western Cape business?', answer: 'Yes. Project discussions, reviews and handover are coordinated online, with requirements agreed before work begins.' },
    ],
  },
  {
    slug: 'web-design-kwazulu-natal',
    name: 'KwaZulu-Natal',
    level: 'province',
    h1: 'Website design for businesses in KwaZulu-Natal',
    description: 'Remote website design and development for businesses in Durban, Pietermaritzburg, Richards Bay and KwaZulu-Natal.',
    intro: 'SihleB provides remote website services to businesses across KwaZulu-Natal, including Durban, Pietermaritzburg, Richards Bay and Ballito. The Durban page covers the existing city-level service information; this page covers the province.',
    focusHeading: 'Give visitors the information they need before they enquire.',
    focusCopy: 'Whether a business serves local customers, visitors or organisations in multiple towns, its site can explain the offer, availability and contact process. A good structure reflects real products and services, and avoids implying that SihleB or a client operates a branch in a place without evidence.',
    businessExamples: ['Hospitality and visitor services', 'Retail and product businesses', 'Professional, logistics and trade services'],
    priorities: [
      { heading: 'Organise for different customer needs', body: 'Separate information by service or audience when that makes it easier for visitors to find what applies to them.' },
      { heading: 'Show genuine service coverage', body: 'Use an accurate list of locations or delivery options, and keep it up to date.' },
      { heading: 'Make mobile contact simple', body: 'Keep the key enquiry action and useful business information easy to reach on smaller screens.' },
    ],
    places: [
      { name: 'Durban / eThekwini', href: '/web-design-durban' },
      { name: 'Pietermaritzburg' },
      { name: 'Richards Bay' },
      { name: 'Ballito' },
    ],
    faqs: [
      { question: 'Does SihleB have a Durban or KwaZulu-Natal branch?', answer: 'No branch is represented here. SihleB works remotely with businesses in KwaZulu-Natal and throughout South Africa.' },
      { question: 'Can a website explain different service areas in the province?', answer: 'Yes. The agreed site can distinguish locations and service arrangements that are relevant to customers, without creating repetitive town pages.' },
    ],
  },
  {
    slug: 'web-design-free-state',
    name: 'Free State',
    level: 'province',
    h1: 'Website design for businesses in the Free State',
    description: 'Remote website design and development for businesses in Bloemfontein, Welkom, Bethlehem and across the Free State.',
    intro: 'SihleB works remotely with businesses throughout the Free State, including Bloemfontein, Welkom, Bethlehem and Harrismith. The Bloemfontein page provides city-level information; this page covers the province as a whole.',
    focusHeading: 'Make the offer clear to customers in town and further afield.',
    focusCopy: 'A useful business website can explain products or services, identify the places actually served and make it easy to ask a question or request a quote. Those details matter for local providers as well as organisations that work across the province or nationally.',
    businessExamples: ['Agriculture-related suppliers and services', 'Retail and local service businesses', 'Professional and education services'],
    priorities: [
      { heading: 'Explain the service in customer language', body: 'Describe what is offered, who it is for and what information helps the business respond.' },
      { heading: 'Use location details responsibly', body: 'Show actual areas served and distinguish remote service from an in-person visit.' },
      { heading: 'Keep the path to contact visible', body: 'Use clear contact options and check the full journey on mobile devices.' },
    ],
    places: [
      { name: 'Bloemfontein / Mangaung', href: '/web-design-bloemfontein' },
      { name: 'Welkom' },
      { name: 'Bethlehem' },
      { name: 'Harrismith' },
    ],
    faqs: [
      { question: 'Can SihleB serve a business outside Bloemfontein?', answer: 'Yes. Work is coordinated remotely across the Free State and other South African provinces.' },
      { question: 'Should a Free State website list every town?', answer: 'Only list places that are relevant to the business’s real service area. A concise, accurate coverage statement is usually more useful than an exhaustive list.' },
    ],
  },
  {
    slug: 'web-design-eastern-cape',
    name: 'Eastern Cape',
    level: 'province',
    h1: 'Website design for businesses in the Eastern Cape',
    description: 'Remote website design and development for businesses in Gqeberha, East London, Mthatha and the Eastern Cape.',
    intro: 'SihleB works remotely with businesses in the Eastern Cape, including Gqeberha, East London, Mthatha and Kariega. The existing Gqeberha page focuses on that city; this page describes service coverage across the province.',
    focusHeading: 'Bring service details and regional coverage into one clear experience.',
    focusCopy: 'For a business with customers in several towns, the website can make its services, operating area and enquiry process clear in one place. Manufacturers, suppliers, tourism operators and local services may need different information; the project should be structured around the business’s verified capabilities.',
    businessExamples: ['Manufacturing and business-to-business suppliers', 'Tourism and accommodation services', 'Retail and professional businesses'],
    priorities: [
      { heading: 'Describe capabilities precisely', body: 'Use current, verifiable service and product information rather than broad claims.' },
      { heading: 'Show how customers can engage', body: 'Explain whether the next step is a quote request, product question, booking or consultation.' },
      { heading: 'Connect city and province pages', body: 'Keep the Gqeberha page focused on its city while this page provides a province-level overview.' },
    ],
    places: [
      { name: 'Gqeberha / Nelson Mandela Bay', href: '/web-design-gqeberha' },
      { name: 'East London' },
      { name: 'Mthatha' },
      { name: 'Kariega' },
    ],
    faqs: [
      { question: 'Does SihleB have an office in the Eastern Cape?', answer: 'No Eastern Cape office or branch is represented. SihleB works remotely with businesses throughout South Africa.' },
      { question: 'Can one website cover Gqeberha and other Eastern Cape service areas?', answer: 'Yes. The site can describe real service coverage across towns and link to a city-specific page when it provides additional useful information.' },
    ],
  },
  {
    slug: 'web-design-ekurhuleni',
    name: 'Ekurhuleni',
    level: 'city',
    parent: { name: 'Gauteng', slug: 'web-design-gauteng' },
    h1: 'Remote website design for Ekurhuleni businesses',
    description: 'Remote website design and development for Ekurhuleni businesses, with clear project scope and online reviews.',
    intro: 'SihleB works remotely with businesses in Ekurhuleni. Project discussions, design reviews and handover are coordinated online; this service-area page does not represent a physical office or branch in the metro.',
    focusHeading: 'Help customers understand your service across the metro.',
    focusCopy: 'A business serving different parts of Ekurhuleni can use its website to make service availability, delivery or appointment details clear. The information should match the business’s actual coverage rather than imply that every service is available everywhere.',
    businessExamples: ['Local trades and service providers', 'Retailers and product businesses', 'Professional practices and business services'],
    priorities: [
      { heading: 'State where work is available', body: 'Explain the parts of the metro a business serves and whether a visit or delivery is required.' },
      { heading: 'Show the right enquiry route', body: 'Use a clear call to action and describe what a customer should include in an enquiry.' },
      { heading: 'Keep service details distinct', body: 'Organise pages around real services instead of repeating the same copy for nearby suburbs.' },
    ],
    faqs: [
      { question: 'Does SihleB have an Ekurhuleni office?', answer: 'No. SihleB is based in Gauteng and works remotely with Ekurhuleni businesses; this page describes remote service coverage.' },
      { question: 'What should an Ekurhuleni business prepare for a website project?', answer: 'A useful starting point is a list of services, the areas actually covered, the intended audience, any existing brand material and the contact action the website should support.' },
    ],
  },
  {
    slug: 'web-design-johannesburg',
    name: 'Johannesburg',
    level: 'city',
    parent: { name: 'Gauteng', slug: 'web-design-gauteng' },
    h1: 'Remote website design for Johannesburg businesses',
    description: 'Custom website design and development for Johannesburg businesses, delivered remotely with an agreed scope.',
    intro: 'SihleB works remotely with Johannesburg businesses. The project is planned around the organisation’s customers, services and priorities, with design feedback and approvals handled online.',
    focusHeading: 'Make the value of your business clear from the first visit.',
    focusCopy: 'A Johannesburg business website can help visitors understand what the organisation does, who it serves and how to start a conversation. The structure should prioritise the questions customers actually ask rather than adding pages simply to target nearby place names.',
    businessExamples: ['Professional and business services', 'Retail and e-commerce businesses', 'Trades, property and local service providers'],
    priorities: [
      { heading: 'Lead with a clear offer', body: 'Explain the service or product in direct language and give visitors a relevant next step.' },
      { heading: 'Support multiple audiences', body: 'Separate content when different customer groups need different details or routes through the site.' },
      { heading: 'Plan for mobile use', body: 'Keep navigation, contact details and key actions usable on phones as well as desktop screens.' },
    ],
    faqs: [
      { question: 'Can SihleB visit a Johannesburg office for meetings?', answer: 'Projects are handled remotely, with conversations and reviews coordinated online. This page does not promise on-site meetings.' },
      { question: 'Can a Johannesburg business serve customers outside the city?', answer: 'Yes. The website can distinguish local work from regional or national services where that reflects the business’s actual operating area.' },
    ],
  },
  {
    slug: 'web-design-pretoria',
    name: 'Pretoria',
    level: 'city',
    parent: { name: 'Gauteng', slug: 'web-design-gauteng' },
    h1: 'Remote website design for Pretoria businesses',
    description: 'Remote website design and development for Pretoria and Tshwane businesses, scoped to real project requirements.',
    intro: 'SihleB provides remote website services to businesses in Pretoria and Tshwane. The studio is based in Gauteng, and project communication, reviews and handover can be completed online.',
    focusHeading: 'Give visitors a clear route through your services.',
    focusCopy: 'A well-structured site can help a Pretoria organisation distinguish its services, explain its process and direct different audiences to useful information. The right pages depend on the business and the questions its customers need answered.',
    businessExamples: ['Consulting and professional services', 'Education and training providers', 'Local retail, trade and service businesses'],
    priorities: [
      { heading: 'Explain how the service works', body: 'Set expectations about eligibility, timing, service area and what happens after a visitor makes contact.' },
      { heading: 'Keep information easy to verify', body: 'Use accurate descriptions, current contact details and clear ownership of supplied content.' },
      { heading: 'Make the next step obvious', body: 'Choose a relevant enquiry, booking or product action and keep it consistent through the page.' },
    ],
    faqs: [
      { question: 'Does SihleB work with businesses across Tshwane?', answer: 'Yes. Website projects are coordinated remotely with businesses in Pretoria and the wider Tshwane area.' },
      { question: 'Can a site explain different services to different audiences?', answer: 'Yes. The page structure can separate services and customer paths when that makes the information easier to use.' },
    ],
  },
  {
    slug: 'web-design-cape-town',
    name: 'Cape Town',
    level: 'city',
    parent: { name: 'Western Cape', slug: 'web-design-western-cape' },
    h1: 'Remote website design for Cape Town businesses',
    description: 'Remote website design and development for Cape Town businesses, with online project reviews and agreed scope.',
    intro: 'SihleB works remotely with businesses in Cape Town. Website requirements, content responsibilities and project approvals are agreed before design begins, with reviews coordinated online.',
    focusHeading: 'Help customers move from discovering your offer to taking action.',
    focusCopy: 'A Cape Town business site can present services, products, booking or delivery details and the right contact route in a clear order. The content should reflect what the business currently offers rather than make unsupported claims about local coverage or results.',
    businessExamples: ['Tourism and accommodation businesses', 'Retail and online stores', 'Professional services and local operators'],
    priorities: [
      { heading: 'Make availability clear', body: 'Explain actual service areas, opening or booking details, and any limits that affect customers.' },
      { heading: 'Use useful product and service information', body: 'Answer practical questions before asking visitors to enquire or buy.' },
      { heading: 'Keep the conversion path simple', body: 'Make the contact, booking or purchase action visible and test it across screen sizes.' },
    ],
    faqs: [
      { question: 'Does SihleB have a Cape Town office?', answer: 'No Cape Town branch is represented. SihleB works remotely with Cape Town businesses and coordinates project reviews online.' },
      { question: 'Can a Cape Town website also describe services elsewhere in the Western Cape?', answer: 'Yes, where the business genuinely serves those areas. The website can state the actual coverage and link to the province-level service-area information.' },
    ],
  },
  {
    slug: 'web-design-durban',
    name: 'Durban',
    level: 'city',
    parent: { name: 'KwaZulu-Natal', slug: 'web-design-kwazulu-natal' },
    h1: 'Remote website design for Durban businesses',
    description: 'Remote website design and development for Durban and eThekwini businesses, planned around agreed requirements.',
    intro: 'SihleB provides remote website design and development to businesses in Durban and eThekwini. Project discussions and design approvals are coordinated online, with no physical Durban office or branch implied.',
    focusHeading: 'Present the right information to each customer group.',
    focusCopy: 'A business may need to explain services to local customers, visitors, suppliers or other organisations. A considered page structure helps those visitors find the relevant details and understand whether the business can meet their needs.',
    businessExamples: ['Hospitality and visitor services', 'Retail and product businesses', 'Professional, logistics and trade services'],
    priorities: [
      { heading: 'Organise content around customer needs', body: 'Separate pages or sections only where customers benefit from a clearer distinction.' },
      { heading: 'Explain location and delivery details', body: 'State real operating areas, appointment options or delivery terms without implying unverified branches.' },
      { heading: 'Use clear calls to action', body: 'Make the next step useful to the visitor, whether that is an enquiry, booking or product question.' },
    ],
    faqs: [
      { question: 'Can a Durban business work with SihleB remotely?', answer: 'Yes. Briefing, design feedback and handover can be coordinated online for businesses in Durban and eThekwini.' },
      { question: 'Can the website support customers across KwaZulu-Natal?', answer: 'Yes. The site can describe the areas genuinely served and distinguish them from locations where the business does not operate.' },
    ],
  },
  {
    slug: 'web-design-gqeberha',
    name: 'Gqeberha',
    level: 'city',
    parent: { name: 'Eastern Cape', slug: 'web-design-eastern-cape' },
    h1: 'Remote website design for Gqeberha businesses',
    description: 'Remote website design and development for Gqeberha and Nelson Mandela Bay businesses.',
    intro: 'SihleB works remotely with businesses in Gqeberha and Nelson Mandela Bay. Project scope, supplied content and review stages are agreed in advance, and collaboration is handled online.',
    focusHeading: 'Make your services and service area easy to understand.',
    focusCopy: 'A clear website can help customers see what a Gqeberha business offers, which parts of Nelson Mandela Bay it serves and how to request more information. Service-area descriptions should match actual operations and remain easy to update.',
    businessExamples: ['Manufacturing and business-to-business suppliers', 'Tourism and accommodation services', 'Local retail and professional businesses'],
    priorities: [
      { heading: 'Describe capability with specifics', body: 'Use current products, services and credentials that the business can substantiate.' },
      { heading: 'Clarify who the service is for', body: 'Help visitors recognise whether the offer applies to their needs before they begin an enquiry.' },
      { heading: 'Keep service-area details accurate', body: 'Name real locations served and avoid near-duplicate pages that add no new information.' },
    ],
    faqs: [
      { question: 'Does SihleB have a Gqeberha office?', answer: 'No Gqeberha office or branch is represented. SihleB works remotely with businesses in Nelson Mandela Bay and across South Africa.' },
      { question: 'Can a website explain service across Nelson Mandela Bay?', answer: 'Yes. The agreed site can describe the business’s actual coverage and tell customers how to enquire from each area.' },
    ],
  },
  {
    slug: 'web-design-bloemfontein',
    name: 'Bloemfontein',
    level: 'city',
    parent: { name: 'Free State', slug: 'web-design-free-state' },
    h1: 'Remote website design for Bloemfontein businesses',
    description: 'Remote website design and development for Bloemfontein and Mangaung businesses.',
    intro: 'SihleB works remotely with businesses in Bloemfontein and Mangaung. Page planning, design reviews and handover are coordinated online, and each project is scoped around its actual content and functionality.',
    focusHeading: 'Help customers understand your offer before they get in touch.',
    focusCopy: 'A useful business site can explain services, products, operating hours or delivery details and show customers how to take the next step. The most effective structure depends on what the organisation provides and what its audience needs to know.',
    businessExamples: ['Agriculture-related suppliers and services', 'Retail and local service businesses', 'Professional and education providers'],
    priorities: [
      { heading: 'Keep business information current', body: 'Use accurate descriptions, hours, contact options and service-area details.' },
      { heading: 'Make enquiry information useful', body: 'Tell visitors what to include when they request a quote or ask about a service.' },
      { heading: 'Plan for local and wider reach', body: 'Explain whether the business serves Mangaung, other Free State towns or customers nationally.' },
    ],
    faqs: [
      { question: 'Can SihleB work remotely with a Mangaung business?', answer: 'Yes. Project conversations, reviews and handover can be completed online for businesses in Bloemfontein and Mangaung.' },
      { question: 'Can one website cover both Bloemfontein and other Free State towns?', answer: 'Yes. The content can state the areas the business actually serves and explain any differences in availability or delivery.' },
    ],
  },
]

export const serviceAreaPagesBySlug: Record<string, ServiceAreaPageContent> = Object.fromEntries(
  serviceAreaPages.map((page) => [page.slug, page]),
)

export type IndustryPageContent = {
  slug: string
  name: string
  h1: string
  description: string
  serviceType: string
  intro: string
  projectSlugs: string[]
  sections: {
    heading: string
    paragraphs: string[]
    list?: string[]
  }[]
  faqs: { question: string; answer: string }[]
}

export const industryPages: IndustryPageContent[] = [
  {
    slug: 'solar-energy',
    name: 'Solar and energy',
    h1: 'Digital solutions for solar and technical service businesses',
    description: 'Improve service presentation, enquiries, quotations, scheduling and customer follow-up for solar, inverter, repair and energy businesses.',
    serviceType: 'Digital solutions for solar and technical service businesses',
    intro: 'Solar, inverter and technical service businesses often manage inspections, quotations, site visits, repairs and customer follow-up across several channels. SihleB can improve the customer-facing explanation and the operational process around it, without assuming every business needs the same system.',
    projectSlugs: ['spot-inverter-repairs', 'eclipse-power-energy'],
    sections: [
      {
        heading: 'Make service information and enquiry handling clearer',
        paragraphs: ['Customers need to understand whether they need a product, assessment, repair or installation, and what information helps the business respond. A clear online presence can establish trust while structured enquiry, quotation and follow-up workflows reduce manual coordination.'],
        list: ['Separate product, installation, maintenance and repair information.', 'Capture site location, equipment details and the preferred next step.', 'Connect accepted quotations to scheduling and job-management processes where required.'],
      },
      {
        heading: 'Choose the right solution for the operation',
        paragraphs: ['SihleB can scope a professional website, a structured quotation workflow, scheduling and notification integrations or a custom job-management process. Advanced functionality is considered separately and should match the work the business actually performs.'],
      },
    ],
    faqs: [
      { question: 'What should a solar or inverter website explain?', answer: 'It should make the business’s actual products or services, operating area and enquiry process clear. Technical specifications and guarantees should be confirmed by the business before publication.' },
      { question: 'Does SihleB guarantee leads or energy savings?', answer: 'No. SihleB can design and build a website to an agreed scope, but does not guarantee search rankings, enquiries, sales or energy outcomes.' },
    ],
  },
  {
    slug: 'travel-tourism',
    name: 'Travel and tourism',
    h1: 'Digital solutions for travel and tourism businesses',
    description: 'Improve travel enquiries, quotations, bookings, availability, reservations and customer communication.',
    serviceType: 'Digital solutions for travel and tourism businesses',
    intro: 'Travel businesses need customers to understand destinations, trip options and enquiry requirements before availability or reservations can be managed. SihleB can improve the customer-facing journey and the operational process behind it, including quotations, bookings and supplier or payment integrations where agreed. The related portfolio entry is a website preview, not a claim about booking or sales results.',
    projectSlugs: ['travel-class-sa'],
    sections: [
      {
        heading: 'Give customers enough detail to make an informed enquiry',
        paragraphs: ['Useful travel information can include the destination, dates or duration, inclusions, exclusions and the details needed for a quotation. It should lead into a clear customer process rather than pretend that every booking or availability rule is connected.'],
        list: ['Organise trips and enquiries around real customer choices.', 'Scope booking, availability or reservation functionality according to the operation.', 'Keep travel terms, contact details and customer communication accurate.'],
      },
      {
        heading: 'Plan the journey before choosing features',
        paragraphs: ['A brochure-style site, enquiry flow and live booking system have different requirements. SihleB agrees the scope first; payments, calendars, supplier feeds and other integrations are not assumed to be included unless specified in the written project scope.'],
      },
    ],
    faqs: [
      { question: 'Can a travel website accept bookings online?', answer: 'A website can include an enquiry path or an agreed booking integration. Live availability, payment processing and supplier connections need to be scoped and confirmed separately.' },
      { question: 'Does a portfolio preview prove booking or revenue results?', answer: 'No. The linked Travel Class SA destination is shown as a client website preview. No booking, traffic or revenue results are claimed on this page.' },
    ],
  },
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    h1: 'Digital solutions for manufacturing and industrial businesses',
    description: 'Present products and capabilities while improving quotations, technical enquiries and operational integrations.',
    serviceType: 'Digital solutions for manufacturing and industrial businesses',
    intro: 'Manufacturers and industrial suppliers need customers to understand products, capabilities and technical requirements before a quotation or project discussion. SihleB can improve this customer-facing information and scope operational workflows or integrations behind it. Armstrong SVT is linked as an existing client website preview; no unverified project features or outcomes are claimed.',
    projectSlugs: ['armstrong-svt'],
    sections: [
      {
        heading: 'Organise product, capability and quotation information',
        paragraphs: ['Customers may need to compare products, supply technical requirements and prepare for a quotation. Clear information and structured enquiry handling can reduce repeated questions and incomplete requests.'],
        list: ['Group products or capabilities around real customer needs.', 'Capture specifications, quantities and relevant project information.', 'Scope quotation, job or system integrations separately when required.'],
      },
      {
        heading: 'Treat technical and compliance claims carefully',
        paragraphs: ['Certifications, tolerances, materials, production capacity and quality statements should be validated by the business. Website design does not itself establish compliance, suitability or performance.'],
      },
    ],
    faqs: [
      { question: 'Can a manufacturing site include a product catalogue?', answer: 'Yes. A catalogue can be part of the project scope. Product data, filtering, downloadable specifications and any quote workflow should be agreed before development.' },
      { question: 'Does the Armstrong SVT preview document manufacturing results?', answer: 'No. It is an existing client website preview linked to its current destination. This page does not claim project performance, certifications or business outcomes.' },
    ],
  },
  {
    slug: 'mining-services',
    name: 'Mining services',
    h1: 'Digital solutions for mining and industrial service businesses',
    description: 'Present capabilities and coverage while improving quotations, procurement enquiries and operational coordination.',
    serviceType: 'Digital solutions for mining and industrial service businesses',
    intro: 'Mining suppliers and service businesses may need to present capabilities, operating scope, sectors served and practical procurement information. SihleB can improve customer understanding and scope quotations, enquiry management or operational integrations behind the website. Siko Mining Services is linked as a client website preview, not as a performance case study.',
    projectSlugs: ['siko-mining-services'],
    sections: [
      {
        heading: 'Present capabilities with clear boundaries',
        paragraphs: ['A useful business site distinguishes current services from planned offerings and gives potential customers enough context to assess fit. Capability statements, project references, certifications and safety information should be current and approved by the business.'],
        list: ['Describe services and intended customer types accurately.', 'Clarify geographic or operational scope where it affects delivery.', 'Provide an enquiry route suited to commercial or procurement questions.'],
      },
      {
        heading: 'Avoid implying credentials or outcomes',
        paragraphs: ['A website can organise approved information but does not certify a supplier, establish compliance or guarantee procurement opportunities. Any such claims must be substantiated by the business before publication.'],
      },
    ],
    faqs: [
      { question: 'What information can a mining services website present?', answer: 'It can present verified services, capabilities, operating scope, approved credentials and a clear contact route. The business remains responsible for confirming technical and compliance claims.' },
      { question: 'Does the Siko Mining Services link represent a case study?', answer: 'It links to an existing client website preview. This page does not publish project metrics, procurement outcomes or unverified service details.' },
    ],
  },
  {
    slug: 'beauty-wellness',
    name: 'Beauty and wellness',
    h1: 'Digital solutions for health and wellness businesses',
    description: 'Present professional services clearly and improve enquiries, appointment enquiries and booking workflows.',
    serviceType: 'Digital solutions for health and wellness businesses',
    intro: 'Health and wellness businesses need customers to understand services, availability and the appropriate next step. SihleB can improve professional presentation and scope enquiry or appointment workflows around the actual operation. This does not provide medical or healthcare compliance services. Lolly Beauty Bar is linked as an existing client website preview, not as a results claim.',
    projectSlugs: ['lolly-beauty-bar'],
    sections: [
      {
        heading: 'Make services and appointment information easy to compare',
        paragraphs: ['A clear service menu can help prospective clients understand what is offered and which option may fit their needs. Appointment availability and booking methods should match the actual process, whether handled manually or through a scoped booking system.'],
        list: ['Group treatments or services into a readable menu.', 'Capture the right enquiry or appointment information.', 'Keep availability, location, hours and customer policies accurate.'],
      },
      {
        heading: 'Use images and customer information responsibly',
        paragraphs: ['Images should be approved for publication and accurately represent the business. Any health, safety or treatment claims should be reviewed by the business and included only when properly supported.'],
      },
    ],
    faqs: [
      { question: 'Can a beauty website include online appointment booking?', answer: 'An enquiry link can be included in the agreed scope. A live calendar, payment step or booking-system integration requires separate requirements and confirmation.' },
      { question: 'Can I publish treatment prices and policies?', answer: 'Yes, when the business supplies and approves current information. The website should make clear how visitors can confirm availability or ask questions.' },
    ],
  },
  {
    slug: 'technology-ict',
    name: 'Technology and ICT',
    h1: 'Digital solutions for technology and professional services',
    description: 'Improve technical service presentation, enquiries, consultation workflows and operational integrations, with a clearly labelled NMAS Innovations internal project preview.',
    serviceType: 'Digital solutions for technology and professional services',
    intro: 'Technology and professional service businesses often need to explain unfamiliar capabilities, consultation requirements and suitable customer workflows. SihleB can improve clarity for prospective clients and scope systems for enquiries, scheduling or process integration. NMAS Innovations is an internal project preview, not an external client case study.',
    projectSlugs: ['nmas-innovations'],
    sections: [
      {
        heading: 'Translate technical capability into customer value',
        paragraphs: ['Start with the intended user and the task they need to complete, then explain the product or service in straightforward terms. Technical detail can follow for readers who need it, without obscuring the main offer.'],
        list: ['Describe the intended users and use cases accurately.', 'Clarify whether the offer is a service, software product or custom project.', 'State what happens after a demo, consultation or enquiry request.'],
      },
      {
        heading: 'Keep project references clearly labelled',
        paragraphs: ['The linked NMAS Innovations site is an internal project. It is included as a design and development preview, not evidence of external client work, customer adoption or product performance.'],
      },
    ],
    faqs: [
      { question: 'Can a technology website explain a complex service simply?', answer: 'Yes. The page structure can introduce the customer problem and core offer first, then provide the technical information relevant to each audience.' },
      { question: 'Is NMAS Innovations an external client reference?', answer: 'No. It is an internal project preview and is labelled that way. No external client outcomes or product performance are claimed.' },
    ],
  },
]

export const industryPagesBySlug: Record<string, IndustryPageContent> = Object.fromEntries(
  industryPages.map((page) => [page.slug, page]),
)
