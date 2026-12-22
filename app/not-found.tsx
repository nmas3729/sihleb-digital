import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="section-pad">
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1 className="section-title font-serif">Page not found</h1>
        <p className="body-copy">The page you requested does not exist or is no longer available.</p>
        <Link className="line-link" href="/">Return to the homepage</Link>
      </div>
    </main>
  )
}
