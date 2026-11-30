export interface Project {
  id: 'capacity' | 'industrian'
  title: string
  category: string
  description: string
  details: string
  tags: string[]
  link?: { label: string; url: string }
}

export const projects: Project[] = [
  {
    id: 'capacity',
    title: 'Capacity Framework',
    category: 'Инструмент для команд',
    description: 'Планировщик загрузки команд разработки. Сопоставляет объём работ с доступным временем и показывает, где команде не хватает ресурсов.',
    details: 'Можно менять состав команды и доступность людей, учитывать отпуска и накладные расходы. Планировщик показывает узкие места и резерв, чтобы сравнить варианты до старта работ.',
    tags: ['Планирование', 'Инженерное управление'],
    link: { label: 'Открыть планировщик', url: 'https://cp.absidorov.ru/' },
  },
  {
    id: 'industrian',
    title: 'Industrian',
    category: 'Игра в разработке',
    description: 'Браузерная экономическая стратегия. Игроки строят города на общей карте, налаживают производство и торгуют с соседями.',
    details: 'Производство, запасы и доставка работают в общей симуляции. Игрок может управлять городом сам или через своего ИИ-агента, которому выдаёт доступ по MCP.',
    tags: ['Градострой', 'Симуляция', 'MCP'],
  },
]
