export default function AboutCard() {
  return (
    <section className="about-panel portfolio-panel" aria-labelledby="focus-title">
      <p className="eyebrow">О себе</p>
      <h2 id="focus-title">Запуск и трансформация продуктов</h2>
      <p>В VK запустил HR-платформу People Hub и собрал команду с нуля. Затем перестроил разработку и релизы в юните из двух продуктов, а после выстроил для того же юнита общую инфраструктуру работы с ИИ.</p>
      <dl className="focus-list">
        <div><dt>35+</dt><dd>человек в команде, которую вырастил вокруг People Hub</dd></div>
        <div><dt>~100</dt><dd>человек в инженерном юните, где перестроил поставку и внедрил ИИ</dd></div>
      </dl>
    </section>
  )
}
