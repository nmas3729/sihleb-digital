'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Menu, X, ChevronDown } from 'lucide-react'
import { resolveRegionalPath } from '@/data/regional-offers'

const mainNavLinks = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About Us' },
  { href: '/insights', label: 'Insights' },
]

const supportLinks = [
  { href: '/portal-preview', label: 'Client Support' },
  { href: '/website-check', label: 'Website Check' },
]

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSupportOpen, setIsSupportOpen] = useState(false)
  const pathname = usePathname()
  const regionalPath = resolveRegionalPath(pathname)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const supportButtonRef = useRef<HTMLButtonElement>(null)
  const supportMenuRef = useRef<HTMLDivElement>(null)

  function closeNavigation() {
    setIsMenuOpen(false)
    setIsSupportOpen(false)
  }

  function handleSupportKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setIsSupportOpen(true)
      requestAnimationFrame(() => supportMenuRef.current?.querySelector<HTMLAnchorElement>('[role="menuitem"]')?.focus())
      return
    }
    if (event.key === 'Escape') {
      event.preventDefault()
      setIsSupportOpen(false)
      supportButtonRef.current?.focus()
    }
  }

  function handleNavigationKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Escape') return
    if (isSupportOpen) {
      setIsSupportOpen(false)
      supportButtonRef.current?.focus()
    } else if (isMenuOpen) {
      setIsMenuOpen(false)
      menuButtonRef.current?.focus()
    }
  }

  function handleSupportMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(supportMenuRef.current?.querySelectorAll<HTMLAnchorElement>('[role="menuitem"]') ?? [])
    const currentIndex = items.indexOf(document.activeElement as HTMLAnchorElement)
    if (event.key === 'Escape') {
      event.preventDefault()
      setIsSupportOpen(false)
      supportButtonRef.current?.focus()
      return
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Home' || event.key === 'End') {
      event.preventDefault()
      const nextIndex = event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? items.length - 1
          : (currentIndex + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length
      items[nextIndex]?.focus()
    }
  }

  if (regionalPath) {
    const { offer, locale } = regionalPath
    const isArabic = locale === 'ar'
    const labels = isArabic
      ? ['ما نبنيه', 'الخطة الشهرية', 'الباقات لمرة واحدة', 'كيف نعمل', 'الأسئلة الشائعة']
      : ['What we build', 'Monthly plan', 'Once-off packages', 'How it works', 'FAQ']

    return (
      <header className="site-header regional-site-header">
        <div className="wrap regional-header-inner">
          <span className="regional-brand">
            <Image
              src="/images/sihleb-about-logo.jpeg"
              alt="SihleB Digital Studio"
              width={200}
              height={200}
              priority
              sizes="72px"
            />
          </span>
          <nav className="regional-primary-nav" aria-label={isArabic ? 'التنقل في الصفحة' : 'Page navigation'}>
            {[
              ['what-we-build', labels[0]],
              ['regional-plan', labels[1]],
              ['once-off-packages', labels[2]],
              ['how-it-works', labels[3]],
              ['faq', labels[4]],
            ].map(([id, label]) => (
              <a href={`#${id}`} key={id}>{label}</a>
            ))}
          </nav>
          <Link
            className="regional-language-toggle"
            href={isArabic ? `/${offer.slug}` : `/${offer.slug}/ar`}
            aria-label={isArabic ? 'عرض الصفحة باللغة الإنجليزية' : 'Read this page in Arabic'}
            dir={isArabic ? 'ltr' : 'rtl'}
            lang={isArabic ? 'en' : 'ar'}
          >
            {isArabic ? 'English' : 'العربية'}
          </Link>
        </div>
      </header>
    )
  }

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand-logo" aria-label="SihleB Digital Studio home" onClick={closeNavigation}>
          <Image src="/images/sihleb-about-logo.jpeg" alt="SihleB Digital Studio — Web Design + Hosting" width={200} height={200} priority sizes="72px" />
        </Link>

        <nav
          className={`main-nav${isMenuOpen ? ' is-open' : ''}`}
          id="main-navigation"
          aria-label="Main navigation"
          onKeyDown={handleNavigationKeyDown}
        >
          <ul className="main-nav-list">
            <li className="mobile-nav-estimate">
              <Link
                href="/project-estimator"
                className="mobile-nav-estimate-link"
                aria-current={pathname === '/project-estimator' ? 'page' : undefined}
                onClick={closeNavigation}
              >
                Get an Instant Estimate <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </li>
            {mainNavLinks.map((link) => (
              <li key={link.href} className="main-nav-item">
                <Link
                  href={link.href}
                  className="main-nav-link"
                  aria-current={pathname === link.href ? 'page' : undefined}
                  onClick={closeNavigation}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="main-nav-item main-nav-support">
              <button
                ref={supportButtonRef}
                className="support-dropdown-btn"
                aria-expanded={isSupportOpen}
                aria-haspopup="menu"
                aria-controls="support-dropdown-menu"
                onClick={() => setIsSupportOpen((open) => !open)}
                onKeyDown={handleSupportKeyDown}
              >
                Support
                <ChevronDown className="support-dropdown-chevron" size={15} aria-hidden="true" />
              </button>
              <div
                ref={supportMenuRef}
                className="support-dropdown-menu"
                id="support-dropdown-menu"
                role="menu"
                hidden={!isSupportOpen}
                onKeyDown={handleSupportMenuKeyDown}
              >
                {supportLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    role="menuitem"
                    aria-current={pathname === link.href ? 'page' : undefined}
                    onClick={closeNavigation}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </li>
            <li className="main-nav-item">
              <Link
                href="/contact"
                className="main-nav-link"
                aria-current={pathname === '/contact' ? 'page' : undefined}
                onClick={closeNavigation}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <Link href="/express" className="nav-cta" onClick={closeNavigation}>
          Managed Plans <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
        <Link
          href="/project-estimator"
          className="nav-cta nav-estimate-cta"
          aria-current={pathname === '/project-estimator' ? 'page' : undefined}
          onClick={closeNavigation}
        >
          Get an Instant Estimate <ArrowUpRight size={15} aria-hidden="true" />
        </Link>

        <button
          ref={menuButtonRef}
          className="mobile-nav-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close main navigation' : 'Open main navigation'}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && isMenuOpen) {
              event.preventDefault()
              setIsMenuOpen(false)
              menuButtonRef.current?.focus()
            }
          }}
        >
          {isMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
