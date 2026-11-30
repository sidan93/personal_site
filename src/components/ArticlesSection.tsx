import { articles } from '@/data/articles'

export default function ArticlesSection() {
  return (
    <section className="portfolio-panel articles-panel" aria-labelledby="articles">
      <h2 id="articles" tabIndex={-1}>Статьи</h2>
      <ul>{articles.map(article => (
        <li key={article.url}><a href={article.url} target="_blank" rel="noopener noreferrer">
          <span><small>{article.source}{article.date && ` · ${article.date}`}</small>{article.title}</span>
          <span aria-hidden="true" className="arrow-up-right" />
        </a></li>
      ))}</ul>
      <div className="draft-shelf" aria-labelledby="draft-title">
        <h3 id="draft-title">В работе</h3>
        <a href="/notes/capacity-bottlenecks/">
          <span><small>Capacity Framework · Часть 2 · Фрагмент черновика</small>Почему релиз стоит, когда у бэкенда есть время</span>
          <span aria-hidden="true" className="arrow-up-right" />
        </a>
      </div>
    </section>
  )
}
