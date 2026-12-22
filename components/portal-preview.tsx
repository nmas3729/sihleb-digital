import { AlertCircle, ArrowRight, Clock3, FileText, Image, MessageSquareText } from 'lucide-react'

const supportOptions = [
  {
    title: 'Request a Website Update',
    description: 'Ask us to change text, images, contact details or other website content.',
    icon: FileText,
  },
  {
    title: 'Report a Website Problem',
    description: 'Tell us if something on your website is not working correctly.',
    icon: AlertCircle,
  },
  {
    title: 'Send Us Files',
    description: 'Share images, documents, logos or other content for your website.',
    icon: Image,
  },
]

export function PortalPreview() {
  return (
    <main className="support-preview-shell">
      <section className="support-hero" aria-labelledby="support-heading">
        <div className="support-hero-copy">
          <span className="support-eyebrow">SihleB Digital Studio · Client Support</span>
          <h1 id="support-heading">How can we help with your website?</h1>
          <p>Need something changed on your website, have a problem, or want to send us new content? We&apos;re here to help.</p>
        </div>
        <span className="support-preview-badge"><span aria-hidden="true" /> Preview only</span>
      </section>

      <section className="support-notice" aria-label="Preview information">
        <span className="support-notice-icon"><MessageSquareText size={18} aria-hidden="true" /></span>
        <div>
          <h2>This support page is a preview</h2>
          <p>Requests, sign-in and file sharing are not available yet. Nothing you enter or select here is sent or saved. Full functionality is coming soon.</p>
        </div>
      </section>

      <section className="support-options" aria-labelledby="support-options-heading">
        <div className="support-section-heading">
          <div>
            <span className="support-eyebrow">Ways we can help</span>
            <h2 id="support-options-heading">Choose what you need</h2>
          </div>
          <p>Select the option that best matches your request.</p>
        </div>
        <div className="support-option-grid">
          {supportOptions.map(({ title, description, icon: Icon }) => (
            <article className="support-option" key={title}>
              <span className="support-option-icon"><Icon size={19} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <button className="support-request-button" type="button" disabled aria-disabled="true">
                <span>Submit a Request</span><ArrowRight size={15} aria-hidden="true" />
              </button>
              <span className="support-coming-soon">Coming soon</span>
            </article>
          ))}
        </div>
      </section>

      <section className="support-hours" aria-labelledby="support-hours-heading">
        <span className="support-hours-icon"><Clock3 size={20} aria-hidden="true" /></span>
        <div>
          <span className="support-eyebrow">When we&apos;re available</span>
          <h2 id="support-hours-heading">Business hours</h2>
        </div>
        <p><strong>Monday to Friday</strong><span>9:00 AM to 5:00 PM</span></p>
      </section>
    </main>
  )
}
