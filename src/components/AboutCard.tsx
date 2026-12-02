export default function AboutCard() {
  return (
    <section id="about" className="profile-story" aria-labelledby="focus-title">
      <p className="eyebrow">Андрей Сидоров</p>
      <h2 id="focus-title">О себе</h2>
      <p className="story-lead">Люблю строить команды с нуля. Для меня лучший результат — когда люди, которых я собрал, сами принимают сильные решения и доводят продукт до пользователей.</p>
      <p>За технологиями я всегда ищу задачу бизнеса. Если хороший специалист тратит полдня на ручные операции, мне интересно, как вернуть ему это время. Для этого я оцифровываю процессы и внедряю ИИ там, где команда каждый день ощутит разницу.</p>
      <p className="mt-4 max-w-prose border-t border-[var(--profile-edge)] pt-3 text-sm leading-relaxed">В 2024 году прошёл подготовку трекеров во ФРИИ, а в 2025-м окончил программу для CTO в «Стратоплане».</p>
      <a className="portfolio-link" href="#experience-title">Опыт работы</a>
    </section>
  )
}
