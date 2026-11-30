import FlipCard from './FlipCard'
import { projects, type Project } from '@/data/projects'

function ProjectDiagram({ id }: { id: Project['id'] }) {
  return (
    <div className={`project-diagram diagram-${id}`} aria-hidden="true">
      <div className="diagram-bar"><i /><i /><i /><span>{id === 'capacity' ? 'План команды' : 'Карта поставок'}</span></div>
      {id === 'capacity' ? (
        <div className="capacity-diagram">
          <div><span>Разработка</span><b /><i /></div>
          <div><span>Тестирование</span><b /><i /></div>
          <div><span>Резерв</span><b /><i /></div>
          <small>УСЛОВНЫЙ ПРИМЕР</small>
        </div>
      ) : (
        <svg className="town-diagram" viewBox="0 0 360 126" fill="none">
          <path d="M0 95 L106 37 214 100 360 19 M0 123 L105 64 216 126 M42 126 L200 35 355 122 M139 0 L0 80 M169 0 L360 108 M232 0 L360 71 M305 0 L360 30" stroke="currentColor" opacity=".24" />
          <path d="M62 85 L110 59 L176 94 L250 53 L297 41" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M101 56l9-5 9 5-9 5zM241 50l9-5 9 5-9 5zM288 38l9-5 9 5-9 5z" fill="currentColor" />
          <circle cx="176" cy="94" r="6" fill="currentColor" />
        </svg>
      )}
    </div>
  )
}

export default function ProjectsSection() {
  return (
    <section className="projects-band" aria-labelledby="projects-title">
      <h2 id="projects-title" tabIndex={-1} className="portfolio-kicker"><span aria-hidden="true" />Проекты</h2>
      {projects.map((project) => (
        <article key={project.id} className={`portfolio-panel project-panel project-${project.id}`}>
          <div>
            <p className="portfolio-kicker">{project.category}</p>
            <h3>{project.title}</h3>
            <FlipCard label={project.title} front={<p>{project.description}</p>} back={<p>{project.details}</p>} />
            <ul className="portfolio-tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            {project.link && <a className="project-link" href={project.link.url}>{project.link.label} <span aria-hidden="true">↗</span></a>}
          </div>
          <ProjectDiagram id={project.id} />
        </article>
      ))}
    </section>
  )
}
