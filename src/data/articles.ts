export interface Article {
  title: string
  source: string
  url: string
  date: string
}

export const articles: Article[] = [
  {
    title: 'Критическое мышление при работе с AI-агентами',
    source: 'AI Knowledge OS',
    url: 'https://ai.absidorov.ru/10.-%D1%81%D1%82%D0%B0%D1%82%D1%8C%D0%B8-%D0%B8-%D1%80%D0%B0%D0%B7%D0%B1%D0%BE%D1%80%D1%8B/critical-thinking-with-agents',
    date: '2026-11',
  },
  {
    title: 'Вся база знаний об ИИ',
    source: 'AI Knowledge OS',
    url: 'https://ai.absidorov.ru/',
    date: '',
  },
]
