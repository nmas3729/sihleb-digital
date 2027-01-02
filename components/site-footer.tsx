'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CookieSettingsButton } from '@/components/cookie-settings-button'
import { resolveRegionalPath } from '@/data/regional-offers'

export function SiteFooter() {
  const regionalPath = resolveRegionalPath(usePathname())
  if (regionalPath) {
    const isArabic = regionalPath.locale === 'ar'
    return (
      <footer
        className="site-footer regional-site-footer"
        dir={isArabic ? 'rtl' : 'ltr'}
        lang={isArabic ? 'ar' : 'en'}
      >
        <div className="wrap regional-footer-inner">
          <span>© {new Date().getFullYear()} SihleB Digital Studio</span>
          <CookieSettingsButton label={isArabic ? 'إعدادات ملفات تعريف الارتباط' : 'Cookie settings'} />
        </div>
      </footer>
    )
  }

  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div className="footer-brand-block">
          <Link href="/" className="footer-brand" aria-label="SihleB Digital Studio home">
            <Image src="/images/sihleb-about-logo.jpeg" alt="SihleB Digital Studio — Web Design + Hosting" width={200} height={200} loading="lazy" sizes="156px" />
          </Link>
          <p>Custom digital solutions, dependable management and ongoing support for established South African businesses.</p>
          <p className="footer-identity">SihleB Digital Studio, a division of NMAS Innovations (Pty) Ltd (Reg. No. 2023/727067/07)</p>
          <nav aria-label="Regional pricing" className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
            <span className="basis-full font-medium text-foreground">Regional plans</span>
            <Link href="/pricing">South Africa</Link>
            <Link href="/kw">Kuwait</Link>
            <Link href="/bh">Bahrain</Link>
            <Link href="/om">Oman</Link>
            <Link href="/qa">Qatar</Link>
            <Link href="/ae">United Arab Emirates</Link>
            <Link href="/sa">Saudi Arabia</Link>
            <Link href="/jo">Jordan</Link>
          </nav>
        </div>
        <div className="footer-grid">
          <nav className="footer-links" aria-label="Explore"><h2 className="footer-label">Explore</h2><Link href="/services">Services</Link><Link href="/work">Work</Link><Link href="/industries">Industries</Link><Link href="/pricing">Pricing</Link><Link href="/express">Managed Plans</Link></nav>
          <nav className="footer-links" aria-label="Company"><h2 className="footer-label">Company</h2><Link href="/about">About</Link><Link href="/insights">Insights</Link></nav>
          <nav className="footer-links" aria-label="Support"><h2 className="footer-label">Support</h2><Link href="/portal-preview">Client Support</Link><Link href="/website-check">Website Check</Link><Link href="/contact">Contact</Link></nav>
          <nav className="footer-links" aria-label="Legal"><h2 className="footer-label">Legal</h2><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms">Terms of service</Link><Link href="/cookie-policy">Cookie policy</Link></nav>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <div className="footer-meta">
          <span className="copyright">© {new Date().getFullYear()} SihleB Digital Studio</span>
          <span className="location">Based in Gauteng · Serving businesses across South Africa</span>
          <span className="location">Hours: Monday to Friday, 09:00–17:00 (SAST)</span>
        </div>
        <div className="cookie-wrapper">
          <CookieSettingsButton />
        </div>
      </div>
    </footer>
  )
}
