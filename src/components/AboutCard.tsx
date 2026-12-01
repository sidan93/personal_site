export default function AboutCard() {
  return (
    <section id="about" className="profile-story" aria-labelledby="focus-title">
      <p className="eyebrow">Андрей Сидоров</p>
      <h2 id="focus-title">О себе</h2>
      <p className="story-lead">Собираю инженерные команды и помогаю им выстроить работу от идеи до релиза.</p>
      <p>Оцифровываю бизнес-процессы. Вместе с людьми, которые ими занимаются, разбираюсь, где теряется время и что можно автоматизировать. Внедряю ИИ в повседневную работу команд — от анализа задач до разработки и поддержки.</p>
      <h3 className="mt-4 font-semibold">Обучение</h3>
      <ul className="mt-1 text-sm leading-relaxed">
        <li>2024 · ФРИИ — подготовка трекеров</li>
        <li>2025 · Стратоплан — программа для CTO</li>
      </ul>
      <a className="portfolio-link" href="#experience-title">Опыт работы</a>
    </section>
  )
}
