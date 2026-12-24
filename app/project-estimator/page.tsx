import type { Metadata } from 'next'
import { ProjectEstimator } from '@/components/project-estimator'
import { createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Instant Project Estimator',
  description: 'Estimate a managed website plan, once-off website project or custom business system with SihleB Digital Studio.',
  path: '/project-estimator',
})

export default function ProjectEstimatorPage() {
  return (
    <main>
      <section className="dark-section">
        <div className="wrap page-intro">
          <span className="eyebrow brand-accent">SihleB Project Estimator</span>
          <h1 className="display text-balance font-serif">Understand the likely investment and the right way to proceed.</h1>
          <p>Answer a few practical questions. You will receive an initial indication, not a final quotation or contractual offer.</p>
        </div>
      </section>
      <ProjectEstimator />
    </main>
  )
}
