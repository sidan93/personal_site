export default function AboutCard() {
  return (
    <section className="portfolio-panel focus-panel" aria-labelledby="focus-title">
      <p className="portfolio-kicker"><span aria-hidden="true" />О себе</p>
      <h2 id="focus-title">От архитектуры до релиза</h2>
      <p>В разработке с 2013 года. Собираю инженерные команды, отвечаю за архитектуру и помогаю доводить изменения до пользователей.</p>
      <ul className="focus-list">
        <li><strong>35+</strong><span>человек в кросс-функциональной команде People Hub на пике</span></li>
        <li><strong>~100</strong><span>человек в инженерном юните, для которого выстроил инфраструктуру работы с ИИ</span></li>
      </ul>
    </section>
  )
}
