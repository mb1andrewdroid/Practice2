const HelpSection = () => (
  <section className="help-section">
    <div className="container">
      <h2 className="help__title">Как мы поможем вам найти репетитора</h2>
      <div className="help__grid">
        <div className="help__item">
          <div className="help__logo">🔍</div>
          <div className="help__card">
            <div className="help__card-text">Быстрый поиск по предметам, цене и рейтингу</div>
          </div>
        </div>
        <div className="help__item">
          <div className="help__logo">⭐</div>
          <div className="help__card">
            <div className="help__card-text">Проверенные репетиторы с отзывами</div>
          </div>
        </div>
        <div className="help__item">
          <div className="help__logo">💬</div>
          <div className="help__card">
            <div className="help__card-text">Быстрая связь и удобное бронирование</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HelpSection;
