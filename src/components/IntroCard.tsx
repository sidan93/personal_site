import ThemeToggle from './ThemeToggle'

export default function IntroCard() {
  return (
    <header className="profile-panel">
      <div className="profile-theme"><ThemeToggle /></div>
      <div className="profile-copy">
        <p className="eyebrow">Технический руководитель</p>
        <h1>Андрей <strong>Сидоров</strong></h1>
        <p className="profile-subtitle">Инженерные команды, архитектура<br />и внедрение ИИ в VK.</p>
        <div className="profile-links" aria-label="Контакты">
          <a className="profile-primary" href="/resume/">Резюме <span aria-hidden="true" className="arrow-up-right" /></a>
          <a href="https://github.com/sidan93">GitHub</a>
          <a href="https://t.me/absidorov">Telegram</a>
          <a href="https://linkedin.com/in/absidorov">LinkedIn</a>
        </div>
      </div>
      <div className="profile-topics">
        <ul aria-label="Направления работы" lang="en">
          <li>Engineering Leadership</li>
          <li>System Architecture</li>
          <li>AI Enablement</li>
        </ul>
      </div>
    </header>
  )
}
