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
    </section>
  )
}
