import { experience } from '@/data/experience'

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 sm:p-6 card-elevated">
      <h2 id="experience-title" className="font-code text-xs font-medium uppercase tracking-widest mb-5 text-[var(--text-muted)]">
        Опыт работы
      </h2>
      <div className="space-y-6">
        {experience.map((job) => (
          <article key={job.company} className="border-l border-[var(--border)] pl-4 sm:pl-5">
            <div className="flex flex-wrap items-baseline gap-x-3 mb-1">
              <h3 className="font-heading text-lg font-bold">
                <a href={job.url} className="portfolio-link">{job.company}</a>
              </h3>
              <span className="font-code text-xs text-[var(--text-muted)]">{job.period}</span>
            </div>
            <p className="font-heading text-sm font-medium mb-3">{job.role}</p>
            <ul className="space-y-3">
              {job.highlights.map((highlight) => (
                <li key={highlight.label} className="text-sm leading-relaxed">
                  <p className="font-medium">{highlight.label}</p>
                  <p className="text-[var(--text-muted)]">{highlight.text}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
