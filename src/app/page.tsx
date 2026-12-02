import IntroCard from '@/components/IntroCard'
import SlidingPanel from '@/components/SlidingPanel'
import ProjectsSection from '@/components/ProjectsSection'
import ArticlesSection from '@/components/ArticlesSection'
import ExperienceSection from '@/components/ExperienceSection'

export default function Home() {
  return (
    <main className="portfolio-shell">
      <div className="portfolio-flow">
        <IntroCard />
        <SlidingPanel variant="portfolio" sides={[
          { id: 'projects', label: 'Проекты', action: 'Вернуться к проектам', content: <ProjectsSection /> },
          { id: 'experience', label: 'Опыт работы', action: 'Показать опыт работы', content: <ExperienceSection /> },
        ]} />
        <ArticlesSection />
      </div>
    </main>
  )
}
