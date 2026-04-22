import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


const subjectsData = {
  subject: [
    { href: '/repetitors/anglijskij-yazyk', text: 'Английский язык' },
    { href: '/repetitors/matematika-elementarnaya', text: 'Математика' },
    { href: '/repetitors/russkij-yazyk', text: 'Русский язык' },
    { href: '/repetitors/informatika', text: 'Информатика' },
    { href: '/repetitors/obshchestvoznanie', text: 'Обществознание' },
    { href: '/repetitors/fizika', text: 'Физика' },
    { href: '/repetitors/himiya', text: 'Химия' },
    { href: '/repetitors/istoriya', text: 'История' },
    { href: '/repetitors/literatura', text: 'Литература' },
    { href: '/repetitors/biologiya', text: 'Биология' },
    { href: '/repetitors/geografiya', text: 'География' },
    { href: '/repetitors/catalog', text: 'Все предметы', outline: true }
  ],
  ege: [
    { href: '/repetitors/anglijskij-yazyk/ege-i-olimpiady', text: 'ЕГЭ по английскому языку' },
    { href: '/repetitors/matematika-elementarnaya/ege-olimpiady', text: 'ЕГЭ по математике' },
    { href: '/repetitors/russkij-yazyk/ege', text: 'ЕГЭ по русскому языку' },
    { href: '/repetitors/informatika/podgotovka-k-ege', text: 'ЕГЭ по информатике' },
    { href: '/repetitors/obshchestvoznanie/ege-olimpiady', text: 'ЕГЭ по обществознанию' },
    { href: '/repetitors/fizika/ege-olimpiady', text: 'ЕГЭ по физике' },
    { href: '/repetitors/himiya/ege-olimpiady', text: 'ЕГЭ по химии' },
    { href: '/repetitors/biologiya/ege-olimpiady', text: 'ЕГЭ по биологии' },
    { href: '/repetitors/istoriya/ege-olimpiady', text: 'ЕГЭ по истории' },
    { href: '/repetitors/literatura/ege', text: 'ЕГЭ по литературе' },
    { href: '/repetitors/geografiya/ege-olimpiady', text: 'ЕГЭ по географии' },
    { href: '/repetitors/catalog', text: 'Все предметы', outline: true }
  ],
  oge: [
    { href: '/repetitors/anglijskij-yazyk/gia-oge', text: 'ОГЭ по английскому языку' },
    { href: '/repetitors/matematika-elementarnaya/gia-oge-olimpiady', text: 'ОГЭ по математике' },
    { href: '/repetitors/russkij-yazyk/gia-oge', text: 'ОГЭ по русскому языку' },
    { href: '/repetitors/informatika/podgotovka-k-oge', text: 'ОГЭ по информатике' },
    { href: '/repetitors/obshchestvoznanie/gia-oge-olimpiady', text: 'ОГЭ по обществознанию' },
    { href: '/repetitors/fizika/gia-oge-olimpiady', text: 'ОГЭ по физике' },
    { href: '/repetitors/himiya/gia-oge-olimpiady', text: 'ОГЭ по химии' },
    { href: '/repetitors/biologiya/gia-oge-olimpiady', text: 'ОГЭ по биологии' },
    { href: '/repetitors/istoriya/gia-oge-olimpiady', text: 'ОГЭ по истории' },
    { href: '/repetitors/literatura/gia-oge', text: 'ОГЭ по литературе' },
    { href: '/repetitors/geografiya/gia-oge-olimpiady', text: 'ОГЭ по географии' },
    { href: '/repetitors/catalog', text: 'Все предметы', outline: true }
  ]
};

const SubjectsSection = ({ setFilterSubjects }) => { 
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('subject');

  const tabs = [
    { id: 'subject', label: 'Предметы' },
    { id: 'ege', label: 'ЕГЭ' },
    { id: 'oge', label: 'ОГЭ' }
  ];

  const items = subjectsData[activeTab];

  const switchTab = (id) => setActiveTab(id);

  return (
    <section className="subjects-section">
      <div className="container">
        <div className="subject__inner">
          <div className="section-header">
            <h1 className="section-header__title">Репетиторы в Москве</h1>
            <div className="subject__controls">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`subject__control ${activeTab === tab.id ? 'is-active' : ''}`}
                  type="button"
                  data-id={tab.id}
                  onClick={() => switchTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className="subject__contents">
            {Object.keys(subjectsData).map(tabId => (
              <div key={tabId} className={`subject__content ${activeTab === tabId ? 'is-active' : ''}`} id={tabId}>
{subjectsData[tabId].map((item, index) => (
  <button 
    key={index} 
    className={`subject__item ${item.outline ? 'subject__item--outline' : ''}`} 
    onClick={() => {
      // Если это "Все предметы" (outline: true), отправляем пустой массив, 
      // иначе отправляем название предмета
      if (item.outline) {
        setFilterSubjects([]); 
      } else {
        setFilterSubjects([item.text]);
      }
      navigate('/tutors');
    }}
  >
    <span>{item.text}</span>
  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubjectsSection;
