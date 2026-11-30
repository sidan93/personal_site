import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Почему релиз стоит, когда у бэкенда есть время | Андрей Сидоров',
  alternates: { canonical: 'https://absidorov.ru/notes/capacity-digital-twin/' },
}

export default function CapacityBottlenecks() {
  return (
    <main className="portfolio-shell note-shell">
      <article className="portfolio-panel">
        <h1>Почему релиз стоит, когда у бэкенда есть время</h1>
        <p>Этот раздел теперь в общем черновике о Capacity Framework.</p>
        <p><Link href="/notes/capacity-digital-twin/#bottlenecks" className="portfolio-link">Перейти к разделу об узких местах →</Link></p>
      </article>
    </main>
  )
}
