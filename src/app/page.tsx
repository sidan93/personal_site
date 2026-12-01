import IntroCard from '@/components/IntroCard'
import AboutCard from '@/components/AboutCard'
import PortfolioFlip from '@/components/PortfolioFlip'
import ProjectsSection from '@/components/ProjectsSection'
import ArticlesSection from '@/components/ArticlesSection'
import ExperienceSection from '@/components/ExperienceSection'

export default function Home() {
  return (
    <main className="portfolio-shell">
      <IntroCard />
      <PortfolioFlip projects={<ProjectsSection />} experience={<ExperienceSection variant="portfolio" />} />
      <div className="career-band">
        <AboutCard />
        <ArticlesSection />
      </div>
    </main>
  )
}
