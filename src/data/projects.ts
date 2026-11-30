export interface Project {
  id: 'knowledge' | 'capacity' | 'industrian'
  title: string
  category: string
  description: string
  details: string
  tags: string[]
  link?: { label: string; url: string }
}

export const projects: Project[] = [
  {
    id: 'knowledge',
    title: 'AI Knowledge OS',
    category: 'Практическая база знаний',
    description: 'Руководства по ИИ для разработчиков: как работать с агентами, выбирать инструменты, проверять результаты и внедрять ИИ в командную разработку.',
    details: 'База связывает справочные материалы, разборы и рабочие примеры. Можно начать с основ Codex и Claude, а затем перейти к автоматизации, проверке работы агентов и собственным сценариям.',
    tags: ['AI Engineering', 'Agents', 'Workflows'],
    link: { label: 'Открыть базу знаний', url: 'https://ai.absidorov.ru/' },
  },
  {
    id: 'capacity',
    title: 'Capacity Framework',
    category: 'Инструмент для команд',
    description: 'Планировщик загрузки команд разработки. Сопоставляет объём работ с доступным временем и показывает, где команде не хватает ресурсов.',
    details: 'Можно менять состав команды и доступность людей, учитывать отпуска и накладные расходы. Планировщик показывает узкие места и резерв, чтобы сравнить варианты до старта работ.',
    tags: ['Capacity Planning', 'Engineering Management'],
    link: { label: 'Открыть планировщик', url: 'https://cp.absidorov.ru/' },
  },
  {
    id: 'industrian',
    title: 'Industrian',
    category: 'Игра в разработке',
    description: 'Браузерная стратегия о союзе человека и ИИ-агента. В мире, пережившем Волну, ты ведёшь общину и решаешь, каким станет её город. Агент помогает воплотить твои планы: строить, налаживать производство и торговать с соседями.',
    details: 'У общины есть Сердце, которое очищает воздух вокруг поселения. Ты можешь управлять городом сам или поручить своему агенту конкретную задачу: проверить запасы, построить лесопилку или организовать поставку. Агент действует с твоего разрешения, а результат становится частью общего мира.',
    tags: ['City Builder', 'Simulation', 'MCP'],
    link: { label: 'Сайт Industrian', url: 'https://industrian.absidorov.ru/' },
  },
]
