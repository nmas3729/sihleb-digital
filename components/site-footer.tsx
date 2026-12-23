import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { createWhatsAppUrl } from '@/lib/whatsapp'
import { AnalyticsConsent } from '@/components/analytics-consent'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-top">
        <div className="footer-brand-block">
          <Link href="/" className="footer-brand" aria-label="SihleB Digital Studio home">
            <Image src="/images/sihleb-about-logo.jpeg" alt="SihleB Digital Studio — Web Design + Hosting" width={200} height={200} loading="lazy" sizes="156px" />
          </Link>
          <p>Website design, development, hosting and support for South African businesses.</p>
          <p className="footer-identity">SihleB Digital Studio, a division of NMAS INNOVATIONS (Pty) Ltd (Reg. No. 2023/727067/07)</p>
        </div>
        <div className="footer-grid">
          <nav className="footer-links" aria-label="Explore"><span className="footer-label">Explore</span><Link href="/about">About Us</Link><Link href="/services">Services</Link><Link href="/work">Client work</Link><Link href="/pricing">Pricing</Link><Link href="/express">Managed Website Plans</Link><Link href="/contact">Contact</Link><Link href="/portal-preview">Client Support</Link><a href="https://nmas.co.za/" target="_blank" rel="noopener noreferrer" aria-label="Visit NMAS Innovations (opens in a new tab)">NMAS Innovations <ArrowUpRight size={12} aria-hidden="true" /></a></nav>
          <nav className="footer-links" aria-label="Resources"><span className="footer-label">Resources</span><Link href="/insights">Insights</Link><Link href="/industries">Website design by industry</Link><Link href="/faq">Frequently asked questions</Link><Link href="/website-hosting-south-africa">Website hosting</Link><Link href="/website-maintenance">Website maintenance</Link><Link href="/website-check">Free website check</Link><Link href="/free-website-audit">Website check status</Link></nav>
          <nav className="footer-links" aria-label="Service areas"><span className="footer-label">Service areas</span><Link href="/service-areas">All provinces and cities</Link><Link href="/web-design-south-africa">South Africa</Link><Link href="/web-design-ekurhuleni">Ekurhuleni</Link><Link href="/web-design-johannesburg">Johannesburg</Link><Link href="/web-design-pretoria">Pretoria</Link><Link href="/web-design-cape-town">Cape Town</Link><Link href="/web-design-durban">Durban / eThekwini</Link><Link href="/web-design-gqeberha">Gqeberha / Nelson Mandela Bay</Link><Link href="/web-design-bloemfontein">Bloemfontein / Mangaung</Link></nav>
          <nav className="footer-links" aria-label="Legal and contact"><span className="footer-label">Legal & contact</span><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms">Terms of service</Link><Link href="/cookie-policy">Cookie policy</Link><a href={createWhatsAppUrl()} target="_blank" rel="noreferrer" data-button-location="footer">Chat on WhatsApp <ArrowUpRight size={12} aria-hidden="true" /></a></nav>
        </div>
      </div>
      <AnalyticsConsent />
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} SihleB Digital Studio</span><span>Based in Gauteng · Serving businesses throughout South Africa remotely</span></div>
    </footer>
  )
}
