import type { MetadataRoute } from 'next'
import { localInsights } from '@/lib/site-content'
import { canonicalUrl, staticPageMetadata } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticUrls: MetadataRoute.Sitemap = [
    { url: canonicalUrl('/') },
    ...Object.keys(staticPageMetadata).map((slug) => ({ url: canonicalUrl(`/${slug}`) })),
  ]
  const articleUrls: MetadataRoute.Sitemap = localInsights.map((article) => ({ url: canonicalUrl(`/insights/${article.slug}`) }))

  const uniqueUrls = new Map([...staticUrls, ...articleUrls].map((entry) => [entry.url, entry]))
  return [...uniqueUrls.values()]
}
