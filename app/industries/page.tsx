import type { Metadata } from 'next'
import { IndustryIndexPage } from '@/components/seo-pages'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Website Design for Selected Industries',
  description: 'Explore practical website planning for selected industries alongside relevant SihleB client website previews.',
  path: '/industries',
})

export default function IndustriesPage() {
  return <IndustryIndexPage />
}
