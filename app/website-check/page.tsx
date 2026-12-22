import type { Metadata } from 'next'
import { WebsiteCheckClient } from '@/components/website-check-client'
import { canonicalUrl, SITE_NAME, SOCIAL_IMAGE_PATH } from '@/lib/seo'

const title = 'Free Website Check & SEO Audit | SihleB Digital Studio'
const description = 'Get a free automated website check for your South African small business. Review public technical, mobile, search, contact and trust signals.'
const canonical = canonicalUrl('/website-check')

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: {
    title,
    description,
    type: 'website',
    url: canonical,
    siteName: SITE_NAME,
    locale: 'en_ZA',
    images: [{ url: canonicalUrl(SOCIAL_IMAGE_PATH), width: 1200, height: 630, alt: `${SITE_NAME} — website check` }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [canonicalUrl(SOCIAL_IMAGE_PATH)] },
}

const faqs = [
  {
    question: 'What does the free website check examine?',
    answer: 'It checks signals in the returned public HTML: HTTPS, viewport, response time, title and description, H1 structure, OpenGraph and parseable JSON-LD, clickable WhatsApp and telephone links, a form or mailto route, a first-section action, a privacy or terms link, and image alt coverage.',
  },
  {
    question: 'Is this a complete professional SEO audit?',
    answer: 'No. It is an automated preliminary check of one public page. It does not crawl the whole website, assess search rankings, validate every structured-data rule, review content quality, or replace a professional technical, SEO, accessibility or legal audit.',
  },
  {
    question: 'Does the tool make changes to my website?',
    answer: 'No. The checker sends a public GET request for the page and reads its HTML. It does not log in, submit forms, execute the page’s JavaScript, load its assets or make changes.',
  },
  {
    question: 'Can it check a website I do not own?',
    answer: 'Only check a website that you own or are authorised to assess. Public accessibility does not grant permission; the required checkbox records your authorisation confirmation.',
  },
  {
    question: 'Why might some results be unavailable?',
    answer: 'A site may block automated requests, require a browser challenge, be temporarily unreachable, return non-HTML or compressed content the checker does not support, exceed the response limit, or take too long. JavaScript-rendered content is not inspected.',
  },
  {
    question: 'What is the difference between this check and a full SihleB website redesign?',
    answer: 'The check gives an automated snapshot of public page signals. A redesign involves human discovery, agreed page and content scope, design, development, testing and a written quote based on the project requirements.',
  },
  {
    question: 'Does a higher score guarantee more enquiries or Google rankings?',
    answer: 'No. The score reflects only the checks listed on this page. It cannot predict rankings, AI recommendations, enquiries, sales or other business outcomes.',
  },
]

export default function WebsiteCheckPage() {
  return (
    <main className="website-check-page">
      <section className="website-check-hero dark-section">
        <div className="wrap website-check-hero-inner">
          <div>
            <span className="eyebrow brand-accent">Free website check · South Africa</span>
            <h1 className="display">Find out what could be holding your website back.</h1>
            <p className="website-check-hero-copy">
              Review public technical and mobile foundations, search signals, customer contact options and key trust links. Get practical opportunities to discuss with SihleB.
            </p>
            <p className="website-check-hero-note">
              This is an automated preliminary assessment of one public page, not a complete professional audit. It does not guarantee search rankings, AI recommendations or business results.
            </p>
            <a className="btn" href="#website-check-tool">Check My Website</a>
          </div>
          <aside className="website-check-scope" aria-label="What the website check does">
            <span className="eyebrow brand-accent">A clear first look</span>
            <ul>
              <li>Only publicly accessible page information is inspected.</li>
              <li>The checker does not log in or modify websites.</li>
              <li>It does not execute page scripts or load external assets.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section id="website-check-tool" className="section-pad website-check-tool-section">
        <div className="wrap website-check-tool-layout">
          <div>
            <span className="eyebrow">Start with a public URL</span>
            <h2 className="section-title">See what the page communicates to visitors.</h2>
            <p className="body-copy">The result explains each check, shows category scores and highlights up to three failed checks to review first.</p>
          </div>
          <WebsiteCheckClient />
        </div>
      </section>

      <section className="section-pad section-muted website-check-method">
        <div className="wrap">
          <div className="section-heading">
            <div><span className="eyebrow">How to read your score</span><h2 className="section-title">An indicator, not a verdict.</h2></div>
            <p className="body-copy">The 100 points are divided across four categories. Each result reflects only the returned HTML and the checks shown in your report.</p>
          </div>
          <div className="website-check-grade-guide">
            <p><strong>Strong</strong><span>80–100</span></p>
            <p><strong>Needs Attention</strong><span>50–79</span></p>
            <p><strong>Critical</strong><span>0–49</span></p>
          </div>
          <p className="website-check-limitation">A privacy or terms link does not establish POPIA compliance. The checker does not assess whether page content is accurate, whether a form successfully sends enquiries, or whether a site performs well in search.</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="wrap faq-list website-check-faq">
          <div className="section-heading">
            <div><span className="eyebrow">Before you begin</span><h2 className="section-title">Website check FAQs.</h2></div>
          </div>
          {faqs.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  )
}
