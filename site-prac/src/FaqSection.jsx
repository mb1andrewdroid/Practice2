import { useState } from 'react';

const faqs = [
  { q: 'Как выбрать репетитора?', a: 'Смотрите рейтинг, отзывы, цену и профиль.' },
  { q: 'Как записаться на урок?', a: 'Нажмите "Записаться" в карточке репетитора.' },
  { q: 'Можно ли отменить урок?', a: 'Да, свяжитесь с репетитором заранее.' },
  { q: 'Как оплатить?', a: 'Оплата напрямую репетитору на уроке.' }
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="faq-section">
      <div className="container">
        <h2 className="section-title">Часто задаваемые вопросы</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button className="faq-question" onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                {faq.q}
                <span className={`faq-arrow ${openIndex === index ? 'open' : ''}`}>▼</span>
              </button>
              {openIndex === index && <div className="faq-answer">{faq.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
