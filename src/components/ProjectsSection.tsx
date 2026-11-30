import { projects } from '@/data/projects'

export default function ProjectsSection() {
  return (
    <section aria-labelledby="projects-title" className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 sm:p-6 card-elevated">
      <h2 id="projects-title" className="font-code text-xs font-medium uppercase tracking-widest mb-5 text-[var(--text-muted)]">
        Проекты
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((project) => (
          <article key={project.title} className="flex min-w-0 flex-col bg-[var(--card-2)] border border-[var(--border)] rounded-xl p-4 card-inner">
            <p className="font-code text-xs text-[var(--text-muted)] mb-2">{project.category}</p>
            <h3 className="font-heading text-lg font-semibold mb-2">{project.title}</h3>
            <p className="text-sm leading-relaxed text-[var(--text-muted)] mb-4">{project.description}</p>
            <ul className="flex flex-wrap gap-1.5 mt-auto">
              {project.tags.map((tag) => (
                <li key={tag} className="font-code px-2 py-0.5 rounded text-xs bg-[var(--tag-bg)] text-[var(--tag-text)]">{tag}</li>
              ))}
            </ul>
            {project.link && (
              <a href={project.link.url} className="portfolio-link mt-3 inline-flex min-h-11 self-start items-center gap-2 font-heading font-semibold text-sm">
                {project.link.label} <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
