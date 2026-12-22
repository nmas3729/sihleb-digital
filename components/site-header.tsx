'use client'

import { useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/express', label: 'Express' },
  { href: '/insights', label: 'Insights' },
  { href: '/portal-preview', label: 'Client Support' },
]

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand-logo" aria-label="SihleB Digital Studio home" onClick={() => setIsMenuOpen(false)}>
          <Image src="/images/sihleb-about-logo.jpeg" alt="SihleB Digital Studio — Web Design + Hosting" width={200} height={200} priority sizes="104px" />
        </Link>
        <button
          ref={menuButtonRef}
          className="mobile-nav-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close main navigation' : 'Open main navigation'}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
        <nav
          id="main-navigation"
          className={`nav-links${isMenuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setIsMenuOpen(false)
              menuButtonRef.current?.focus()
            }
          }}
        >
          {links.map((link) => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined} onClick={() => setIsMenuOpen(false)}>{link.label}</Link>)}
          <Link href="/contact" className="nav-cta" onClick={() => setIsMenuOpen(false)}>Let&apos;s talk <ArrowUpRight size={13} aria-hidden="true" /></Link>
          <Link href="/free-website-audit" className="nav-cta" onClick={() => setIsMenuOpen(false)}>Free Website Review</Link>
        </nav>
      </div>
    </header>
  )
}
