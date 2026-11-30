export default function ResumeSection() {
  return (
    <section className="portfolio-panel resume-panel" aria-labelledby="resume-title">
      <h2 id="resume-title">Резюме</h2>
      <p>Опыт работы и контакты на отдельной странице.</p>
      <a href="/resume/" className="project-link">Открыть резюме <span aria-hidden="true" className="arrow-up-right" /></a>
    </section>
  )
}
