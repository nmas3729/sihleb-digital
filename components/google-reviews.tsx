import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function GoogleReviews() {
  return (
    <section className="section-pad reviews-section">
      <div className="wrap">
        <div className="section-heading"><div><span className="eyebrow">Google reviews</span><h2 className="section-title">What our clients say.</h2></div><Link className="line-link" href="https://www.google.com/maps/contrib/112822725102216966942/reviews?hl=en-GB" target="_blank" rel="noreferrer">Read Google reviews <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
        <p className="body-copy">No published reviews are currently available.</p>
      </div>
    </section>
  )
}
