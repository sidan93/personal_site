export default function ResumeSection() {
  return (
    <section className="h-full bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 sm:p-6 card-elevated">
      <h2 className="font-code text-xs font-medium uppercase tracking-widest mb-3 text-[var(--text-muted)]">Резюме</h2>
      <p className="text-sm leading-relaxed text-[var(--text-muted)]">Опыт работы и контакты на отдельной странице.</p>
      <a href="/resume/" className="portfolio-link inline-flex min-h-11 items-center gap-2 mt-2 font-heading font-semibold text-sm">
        Открыть резюме <span aria-hidden="true">→</span>
      </a>
    </section>
  )
}
