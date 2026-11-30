export default function AboutCard() {
  return (
    <section className="h-full bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 sm:p-6 card-elevated">
      <h2 className="font-code text-xs font-medium uppercase tracking-widest mb-4 text-[var(--text-muted)]">О себе</h2>
      <p className="leading-relaxed mb-3 text-sm">
        В разработке с 2013 года. Собираю инженерные команды, отвечаю за архитектуру и помогаю доводить изменения до пользователей.
      </p>
      <p className="leading-relaxed text-sm text-[var(--text-muted)]">
        Сейчас занимаюсь внедрением ИИ в разработку: общим контекстом для агентов, командными инструментами и сценариями поддержки.
      </p>
    </section>
  )
}
