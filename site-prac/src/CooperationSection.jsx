const CooperationSection = () => (
  <section className="cooperation-new">
    <div className="container">
      <div className="cooperation-new__grid">
        <div className="cooperation-new__primary">
          <div className="cooperation-new__title">Вы репетитор <br /> и&nbsp;хотите <br /> сотрудничать?</div>
          <img className="cooperation-new__img" src="https://via.placeholder.com/279x192?text=Cooperation" alt="Cooperation" />
        </div>
        <div className="cooperation-new__item cooperation-new__item--1">
          <div className="cooperation-new__item-number">01</div>
<div className="cooperation-new__item-content">Изучите правила <br /> сотрудничества</div>
        </div>
        <div className="cooperation-new__item cooperation-new__item--2">
          <div className="cooperation-new__item-number">02</div>
          <div className="cooperation-new__item-content">Создайте профиль <br /> на сайте</div>
        </div>
        <div className="cooperation-new__item cooperation-new__item--3">
          <div className="cooperation-new__item-number">03</div>
          <div className="cooperation-new__item-content">Создайте <br /> анкету</div>
        </div>
        <div className="cooperation-new__item cooperation-new__item--4">
          <div className="cooperation-new__item-number">04</div>
          <div className="cooperation-new__item-content">Отвечайте <br /> на заявки учеников</div>
        </div>
        <div className="cooperation-new__item cooperation-new__item--5">
          <div className="cooperation-new__item-number">05</div>
          <div className="cooperation-new__item-content">Заниматесь <br /> с учениками</div>
        </div>
        <a href="/register" className="cooperation-new__item-link" onClick={() => {/* reg modal */}}>
          <span>Зарегистрироваться</span>
          <svg className="icon" style={{width: '20px', height: '20px'}}>
            <use href="#arrow-right-bottom"></use>
          </svg>
        </a>
      </div>
    </div>
  </section>
);

export default CooperationSection;
