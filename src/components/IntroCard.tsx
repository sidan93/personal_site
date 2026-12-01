import AboutCard from './AboutCard'
import SlidingPanel from './SlidingPanel'
import ThemeToggle from './ThemeToggle'

export default function IntroCard() {
  return (
    <header className="profile-panel">
      <SlidingPanel variant="profile" sides={[
        { id: 'profile', label: 'Профиль', action: 'Вернуться к профилю', content: <ProfileCover /> },
        { id: 'about', label: 'О себе', action: 'Показать раздел «О себе»', content: <AboutCard /> },
      ]} />
      <div className="profile-footer">
        <nav className="profile-links" aria-label="Контакты">
          <a className="profile-primary" href="/resume/">Резюме <span aria-hidden="true" className="arrow-up-right" /></a>
          <a href="https://github.com/sidan93">GitHub</a>
          <a href="https://t.me/absidorov">Telegram</a>
          <a href="https://linkedin.com/in/absidorov">LinkedIn</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}

function ProfileCover() {
  return (
    <div id="profile" className="profile-cover">
      <div className="profile-copy">
        <p className="eyebrow">Технический руководитель</p>
        <h1>Андрей <strong>Сидоров</strong></h1>
        <p className="profile-subtitle">Инженерные команды, архитектура<br />и внедрение ИИ.</p>
      </div>
      <div className="profile-topics">
        <ul aria-label="Направления работы" lang="en">
          <li>Engineering Leadership</li>
          <li>System Architecture</li>
          <li>AI Enablement</li>
        </ul>
      </div>
    </div>
  )
}
