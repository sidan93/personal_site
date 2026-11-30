import IntroCard from '@/components/IntroCard'
import AboutCard from '@/components/AboutCard'
import ProjectsSection from '@/components/ProjectsSection'
import ArticlesSection from '@/components/ArticlesSection'
import ResumeSection from '@/components/ResumeSection'
import ExperienceSection from '@/components/ExperienceSection'

export default function Home() {
  return (
    <main className="portfolio-shell">
      <div className="portfolio-top">
        <a href="/" className="portfolio-wordmark" aria-label="Андрей Сидоров, главная">А<span>/</span>С</a>
        <nav aria-label="Разделы сайта">
          <a href="#projects-title">Проекты</a>
          <a href="#experience">Опыт</a>
          <a href="/resume/">Резюме</a>
        </nav>
      </div>
      <div className="portfolio-grid">
        <IntroCard />
        <AboutCard />
        <div className="portfolio-wide" id="projects"><ProjectsSection /></div>
        <div className="portfolio-wide"><ExperienceSection /></div>
        <ArticlesSection />
        <ResumeSection />
      </div>
    </main>
  )
}
