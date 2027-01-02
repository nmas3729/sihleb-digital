import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { FloatingWhatsApp } from '@/components/floating-whatsapp'
import { JsonLd } from '@/components/json-ld'
import { AnalyticsConsent } from '@/components/analytics-consent'
import { DEFAULT_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_IMAGE_PATH, globalStructuredData } from '@/lib/seo'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })
const openingHoursSpecification = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map((day) => ({
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: `https://schema.org/${day}`,
  opens: '09:00',
  closes: '17:00',
}))
const layoutStructuredData = {
  ...globalStructuredData,
  '@graph': globalStructuredData['@graph'].map((item) =>
    item['@type'] === 'Organization' && item.name === SITE_NAME
      ? { ...item, openingHoursSpecification }
      : item,
  ),
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Web Design, Development and Hosting | ${SITE_NAME}`,
  description: DEFAULT_DESCRIPTION,
  generator: SITE_NAME,
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: 'Website Design and Development for South African Businesses',
    description: DEFAULT_DESCRIPTION,
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_ZA',
    images: [{ url: SOCIAL_IMAGE_PATH, width: 1200, height: 630, alt: `${SITE_NAME} — website design and development` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Design and Development for South African Businesses',
    description: DEFAULT_DESCRIPTION,
    images: [SOCIAL_IMAGE_PATH],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#071A23',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-ZA" className="bg-background" data-scroll-behavior="smooth"><body suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} antialiased`}><a className="skip-link" href="#main-content">Skip to main content</a><JsonLd data={layoutStructuredData} /><SiteHeader /><div id="main-content" tabIndex={-1}>{children}</div><AnalyticsConsent /><SiteFooter /><FloatingWhatsApp /></body></html>
}
