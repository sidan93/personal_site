import ThemeToggle from './ThemeToggle'

export default function IntroCard() {
  return (
    <header className="portfolio-panel profile-panel">
      <div className="portfolio-row">
        <p className="portfolio-kicker"><span aria-hidden="true" />Личное портфолио</p>
        <ThemeToggle />
      </div>
      <div className="identity">
        <span aria-hidden="true" className="identity-mark">АС</span>
        <div>
          <h1>Андрей Сидоров</h1>
          <p>Технический руководитель</p>
        </div>
      </div>
      <ul className="portfolio-tags" aria-label="Направления">
        <li>Инженерные команды</li><li>Архитектура</li><li>Внедрение ИИ</li>
      </ul>
      <div className="profile-links" aria-label="Контакты">
        <a className="profile-primary" href="/resume/">Резюме <span aria-hidden="true">↗</span></a>
        <a href="https://github.com/sidan93">GitHub</a>
        <a href="https://t.me/absidorov">Telegram</a>
        <a href="https://linkedin.com/in/absidorov">LinkedIn</a>
      </div>
    </header>
  )
}
