import { experience, portfolioExperience } from '@/data/experience'

export default function ExperienceSection({ variant = 'resume' }: { variant?: 'portfolio' | 'resume' }) {
  const jobs = variant === 'portfolio' ? portfolioExperience : experience
  return (
    <section id="experience" aria-labelledby="experience-title" className="experience-panel portfolio-panel">
      <h2 id="experience-title" tabIndex={-1}>Опыт работы</h2>
      {jobs.map(job => (
        <article key={job.company} className="career-entry">
          <div className="employer"><h3><a href={job.url}>{job.company} <span aria-hidden="true" className="arrow-up-right" /></a></h3><span>{job.period}</span></div>
          <p className="career-role">{job.role}</p>
          <ul className={job.company === 'VK' ? 'career-milestones' : undefined}>{job.highlights.map(highlight => (
            <li key={highlight.label}><h4>{highlight.label}</h4><p>{highlight.text}</p></li>
          ))}</ul>
        </article>
      ))}
    </section>
  )
}
