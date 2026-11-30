import type { Metadata } from 'next'
import ExperienceSection from '@/components/ExperienceSection'

export const metadata: Metadata = {
  title: 'Резюме | Андрей Сидоров',
  description: 'Опыт Андрея Сидорова: техническое руководство, архитектура, поставка и внедрение ИИ в разработку.',
}

export default function Resume() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <a href="/" className="portfolio-link inline-flex min-h-11 items-center mb-4">← На главную</a>
      <header className="mb-6">
        <p className="font-code text-xs uppercase tracking-widest text-[var(--text-muted)] mb-2">Резюме</p>
        <h1 className="font-heading text-4xl font-bold mb-2">Андрей Сидоров</h1>
        <p className="text-[var(--text-muted)] leading-relaxed">Техническое руководство, архитектура и внедрение ИИ в разработку.</p>
      </header>
      <ExperienceSection />
      <section aria-labelledby="contact-title" className="mt-5 bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 sm:p-6 card-elevated">
        <h2 id="contact-title" className="font-heading text-lg font-semibold mb-2">Контакты</h2>
        <div className="flex flex-wrap gap-x-5">
          <a href="https://t.me/absidorov" className="portfolio-link inline-flex min-h-11 items-center">Telegram</a>
          <a href="https://github.com/sidan93" className="portfolio-link inline-flex min-h-11 items-center">GitHub</a>
        </div>
      </section>
    </main>
  )
}
