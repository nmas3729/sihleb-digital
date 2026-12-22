import Image from 'next/image'
import { localProjects } from '@/lib/site-content'

export function ProjectShowcase({ limit }: { limit?: number }) {
  const projects = typeof limit === 'number' ? localProjects.slice(0, limit) : localProjects

  return (
    <section className="section-pad">
      <div className="wrap project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.slug}>
            <div className="project-visuals">
              <div className="project-desktop">
                <Image src={project.desktopPreview} alt={`${project.title} website shown on desktop`} fill sizes="(max-width: 760px) 70vw, (max-width: 1180px) 45vw, 580px" />
                <span className="preview-label">Desktop view</span>
              </div>
              <div className="project-mobile">
                <Image src={project.mobilePreview} alt={`${project.title} website shown on mobile`} fill sizes="(max-width: 760px) 18vw, 140px" />
                <span className="preview-label">Mobile view</span>
              </div>
            </div>
            <div className="project-meta">
              <div>
                <span className="eyebrow project-kind">{project.projectType === 'internal' ? 'Internal project' : 'Client project'}</span>
                <h2>{project.title}</h2>
                <p className="project-category">{project.category}</p>
                <p className="project-description">{project.description}</p>
                <a className="line-link" href={project.destination} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${project.title} website (opens in a new tab)`}>Visit website</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
