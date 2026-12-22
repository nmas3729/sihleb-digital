import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs, type BreadcrumbItem } from '@/components/breadcrumbs'
import { JsonLd } from '@/components/json-ld'
import { localInsights } from '@/lib/site-content'
import {
  createArticleStructuredData,
  createBreadcrumbStructuredData,
  createPageMetadata,
} from '@/lib/seo'

type ArticlePageProps = { params: Promise<{ slug: string }> }

function getPublishedArticle(slug: string) {
  return localInsights.find((article) => article.slug === slug)
}

export function generateStaticParams() {
  return localInsights.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getPublishedArticle(slug)
  if (!article) return { title: 'Insights' }

  return createPageMetadata({
    title: article.title,
    description: article.description,
    path: `/insights/${slug}`,
    openGraphType: 'article',
    publishedTime: article.date,
  })
}

export default async function InsightArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = getPublishedArticle(slug)
  if (!article) notFound()

  const path = `/insights/${slug}`
  const breadcrumbs: BreadcrumbItem[] = [
    { name: 'Home', path: '/' },
    { name: 'Insights', path: '/insights' },
    { name: article.title, path },
  ]
  const publishedDate = article.date

  return (
    <main>
      <JsonLd data={createBreadcrumbStructuredData(breadcrumbs)} />
      <JsonLd data={createArticleStructuredData({
        title: article.title,
        description: article.description,
        slug,
        datePublished: publishedDate,
        category: article.category,
      })} />
      <section className="dark-section">
        <div className="wrap page-intro">
          <Breadcrumbs items={breadcrumbs} />
          <span className="eyebrow brand-accent">Insights / {article.category}</span>
          <h1 className="display text-balance font-serif">{article.title}</h1>
          <p>{article.description}</p>
        </div>
      </section>
      <section className="section-pad">
        <article className="wrap article-body">
          <p className="article-byline">
            By SihleB Digital Studio · Published{' '}
            <time dateTime={publishedDate}>{new Intl.DateTimeFormat('en-ZA', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${publishedDate}T00:00:00Z`))}</time>
          </p>
          <div className="rich-content">
            {article.sections.map(({ heading, paragraphs, list }, sectionIndex) => (
              <section key={heading ?? `intro-${sectionIndex}`}>
                {heading && <h2>{heading}</h2>}
                {paragraphs.map((paragraph, paragraphIndex) => <p key={`${sectionIndex}-${paragraphIndex}`}>{paragraph}</p>)}
                {list && <ul>{list.map((item) => <li key={item}>{item}</li>)}</ul>}
              </section>
            ))}
          </div>
        </article>
      </section>
      <section className="section-pad">
        <div className="wrap cta-panel">
          <div>
            <span className="eyebrow">Have a website question?</span>
            <h2>Talk through your next step.</h2>
          </div>
          <Link href="/contact" className="btn">Contact SihleB</Link>
        </div>
      </section>
    </main>
  )
}
