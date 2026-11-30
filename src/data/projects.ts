export interface Project {
  title: string
  category: string
  description: string
  tags: string[]
  link?: { label: string; url: string }
}

export const projects: Project[] = [
  {
    title: 'Capacity Framework',
    category: 'Инструмент для команд',
    description: 'Планировщик загрузки команд разработки. Помогает сопоставить объём работ с доступным временем, найти узкие места и увидеть эффект от изменения состава команды.',
    tags: ['Планирование', 'Инженерное управление'],
    link: { label: 'Открыть планировщик', url: 'https://cp.absidorov.ru/' },
  },
  {
    title: 'Industrian',
    category: 'Игра в разработке',
    description: 'Браузерная экономическая стратегия на общей карте. Игроки строят города, налаживают производство и торгуют с соседями. Управление городом можно делегировать своему ИИ-агенту.',
    tags: ['Градострой', 'Симуляция', 'MCP'],
  },
]
