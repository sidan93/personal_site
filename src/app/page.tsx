import IntroCard from '@/components/IntroCard'
import AboutCard from '@/components/AboutCard'
import ProjectsSection from '@/components/ProjectsSection'
import ArticlesSection from '@/components/ArticlesSection'
import ResumeSection from '@/components/ResumeSection'
import ExperienceSection from '@/components/ExperienceSection'

export default function Home() {
  return (
    <main className="portfolio-shell">
      <IntroCard />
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
