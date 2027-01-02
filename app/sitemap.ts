import type { MetadataRoute } from 'next'
import { localInsights } from '@/lib/site-content'
import { industryRegistry, industryHubs } from '@/data/industries'
import { regionalOffers } from '@/data/regional-offers'
import { canonicalUrl, staticPageMetadata } from '@/lib/seo'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticUrls: MetadataRoute.Sitemap = [
    { url: canonicalUrl('/') },
    { url: canonicalUrl('/industries') },
    { url: canonicalUrl('/website-check') },
    { url: canonicalUrl('/project-estimator') },
    ...Object.keys(staticPageMetadata).map((slug) => ({ url: canonicalUrl(`/${slug}`) })),
    ...regionalOffers.flatMap(({ slug }) => [
      { url: canonicalUrl(`/${slug}`) },
      { url: canonicalUrl(`/${slug}/ar`) },
    ]),
  ]
  const articleUrls: MetadataRoute.Sitemap = localInsights.map((article) => ({ url: canonicalUrl(`/insights/${article.slug}`) }))
  const industryUrls: MetadataRoute.Sitemap = [
    ...industryHubs.map((industry) => ({
      url: canonicalUrl(`/industries/${industry.slug}`),
      lastModified: new Date(industry.lastModified),
    })),
    ...industryRegistry
      .filter((industry) => industry.indexed)
      .map((industry) => ({
        url: canonicalUrl(`/industries/${industry.hubSlug}/${industry.slug}`),
        lastModified: new Date(industry.lastModified),
      })),
  ]

  const uniqueUrls = new Map([...staticUrls, ...articleUrls, ...industryUrls].map((entry) => [entry.url, entry]))
  return [...uniqueUrls.values()]
}
