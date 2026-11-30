import Link from 'next/link'

const materials = [
  {
    id: 'capacity-part-one',
    kind: 'Черновик',
    meta: 'Capacity Framework · Часть 1',
    title: 'Цифровой двойник ИТ-производства: как мы построили систему управления в Excel',
    href: '/notes/capacity-digital-twin/',
  },
  {
    id: 'draft-title',
    kind: 'Черновик',
    meta: 'Capacity Framework · Часть 2',
    title: 'Почему релиз стоит, когда у бэкенда есть время',
    href: '/notes/capacity-bottlenecks/',
  },
  {
    id: 'claude-engineering-loop',
    kind: 'Мини-проект',
    meta: 'GitHub',
    title: 'Claude Engineering Loop',
    description: 'Шаблон CLAUDE.md для планирования, проверки результата и ограничения повторных попыток.',
    href: 'https://github.com/sidan93/claude-eng-loop',
  },
]

export default function ArticlesSection() {
  return (
    <section className="writing-band" aria-labelledby="articles">
      <h2 id="articles" className="section-title" tabIndex={-1}>Статьи и наработки</h2>
      <div className="material-list">
        {materials.map(({ id, kind, meta, title, href, description }) => (
          <article key={id} className="draft-card project-panel" id={id}>
            <Link href={href} className="draft-card-link">
              <div className="draft-card-copy">
                <p className="eyebrow">{kind} <span className="draft-card-meta">{meta}</span></p>
                <h3>{title}</h3>
                {description && <p className="draft-card-description">{description}</p>}
              </div>
              <span aria-hidden="true" className="draft-card-arrow"><span className="arrow-up-right" /></span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
