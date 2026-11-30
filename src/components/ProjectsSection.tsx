import AssemblyArt from './AssemblyArt'
import FlipCard from './FlipCard'
import { projects } from '@/data/projects'

export default function ProjectsSection() {
  return (
    <section className="projects-band" aria-labelledby="projects-title" id="projects">
      <h2 id="projects-title" tabIndex={-1} className="section-title">Проекты</h2>
      <div className="project-grid">
        {projects.map(project => (
          <article key={project.id} className={`project-panel project-${project.id}`}>
            <div className="project-stage">
              <div className="project-heading">
                <p className="eyebrow">{project.category}</p>
                <h3>{project.title}</h3>
              </div>
              <AssemblyArt subject={project.id} />
            </div>
            <div className="project-copy">
              <ul className="project-tags" lang="en">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
              <FlipCard label={project.title} front={project.description} back={project.details}>
                {project.link && <a className="project-link" href={project.link.url}>{project.link.label} <span aria-hidden="true" className="arrow-up-right" /></a>}
              </FlipCard>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
