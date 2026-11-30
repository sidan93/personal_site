export default function AboutCard() {
  return (
    <section className="about-panel portfolio-panel" aria-labelledby="focus-title">
      <p className="eyebrow">О себе</p>
      <h2 id="focus-title">От архитектуры до релиза</h2>
      <p>В разработке с 2013 года. Собираю инженерные команды, отвечаю за архитектуру и помогаю доводить изменения до пользователей.</p>
      <dl className="focus-list">
        <div><dt>35+</dt><dd>человек в кросс-функциональной команде People Hub на пике</dd></div>
        <div><dt>~100</dt><dd>человек в инженерном юните, для которого выстроил инфраструктуру работы с ИИ</dd></div>
      </dl>
    </section>
  )
}
