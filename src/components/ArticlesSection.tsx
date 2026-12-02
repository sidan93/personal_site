import Link from 'next/link'

const materials = [
  {
    id: 'engineering-delivery-methodology',
    kind: 'Статья',
    meta: 'Инженерная производительность',
    title: 'Как измерять объём и глубину инженерной работы',
    description: 'Как оценить объём поставленных изменений и глубину их проработки по материалам инициатив, а не по числу задач.',
    href: '/notes/engineering-delivery-methodology/',
  },
  {
    id: 'draft-title',
    kind: 'Черновик',
    meta: 'Планирование разработки',
    title: 'Capacity Framework: как планировать загрузку команд',
    href: '/notes/capacity-digital-twin/',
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
