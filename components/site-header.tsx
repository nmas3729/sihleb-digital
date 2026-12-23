'use client'

import { useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Menu, X, ChevronDown } from 'lucide-react'

const mainNavLinks = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
]

const supportLinks = [
  { href: '/portal-preview', label: 'Client Support' },
  { href: '/website-check', label: 'Website Check' },
]

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSupportOpen, setIsSupportOpen] = useState(false)
  const pathname = usePathname()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const supportButtonRef = useRef<HTMLButtonElement>(null)

  const handleSupportKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      setIsSupportOpen(false)
      supportButtonRef.current?.focus()
    }
  }

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand-logo" aria-label="SihleB Digital Studio home" onClick={() => setIsMenuOpen(false)}>
          <Image src="/images/sihleb-about-logo.jpeg" alt="SihleB Digital Studio — Web Design + Hosting" width={200} height={200} priority sizes="104px" />
        </Link>

        <nav className="main-nav">
          <ul className="main-nav-list">
            {mainNavLinks.map((link) => (
              <li key={link.href} className="main-nav-item">
                <Link
                  href={link.href}
                  className="main-nav-link"
                  aria-current={pathname === link.href ? 'page' : undefined}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="main-nav-support">
            <button
              ref={supportButtonRef}
              className="support-dropdown-btn"
              aria-label="Support"
              aria-expanded={isSupportOpen}
              aria-haspopup="true"
              onClick={() => setIsSupportOpen((open) => !open)}
              onKeyDown={handleSupportKeyDown}
            >
              Support
              <ChevronDown className="support-dropdown-chevron" size={12} aria-hidden="true" />
            </button>
          </div>
          <Link href="/express" className="nav-cta">
            Managed Plans <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </nav>

        <nav className="nav-links" id="main-navigation" aria-label="Main navigation">
          {mainNavLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-links-link"
              aria-current={pathname === link.href ? 'page' : undefined}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/express" className="nav-links-nav-cta">
            Managed Plans <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
          {supportLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-links-support"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          className="mobile-nav-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close main navigation' : 'Open main navigation'}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation-mobile"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
