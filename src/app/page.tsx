import IntroCard from '@/components/IntroCard'
import AboutCard from '@/components/AboutCard'
import ProjectsSection from '@/components/ProjectsSection'
import ArticlesSection from '@/components/ArticlesSection'
import ResumeSection from '@/components/ResumeSection'
import ExperienceSection from '@/components/ExperienceSection'
import ThemeToggle from '@/components/ThemeToggle'
import KnowledgeFeature from '@/components/KnowledgeFeature'

export default function Home() {
  return (
    <main className="portfolio-shell">
      <div className="portfolio-top">
        <a href="/" className="portfolio-wordmark" aria-label="Андрей Сидоров, главная">А<span>/</span>С</a>
        <nav aria-label="Разделы сайта">
          <a href="#projects-title">Проекты</a>
          <a href="#experience-title">Опыт</a>
          <a href="#articles">Статьи</a>
        </nav>
        <ThemeToggle />
      </div>
      <IntroCard />
      <KnowledgeFeature />
      <ProjectsSection />
      <div className="career-band">
        <AboutCard />
        <ExperienceSection />
      </div>
      <div className="reading-band">
        <ArticlesSection />
        <ResumeSection />
      </div>
    </main>
  )
}
