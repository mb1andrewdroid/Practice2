import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { api } from './utils/api';

// Список предметов для фильтров (должен совпадать с названиями в базе)
const subjects = ['Английский язык', 'Математика', 'Русский язык' ,'Информатика', 'Обществознание', 'Физика' ,'Химия' ,'История' ,'Литература' ,'Биология', 'География'];

const Stars = ({ rating }) => {
  const stars = Array(5).fill('⭐').map((star, i) => (
    <span key={i} style={{ color: i < rating ? '#f39c12' : '#bdc3c7' }}>
      ⭐
    </span>
  ));
  return <div className="stars">{stars}</div>;
};

const TutorCard = ({ tutor, user }) => (
  <Link to={`/tutor/${tutor.id}`} className="tutor-card-link">
    <div className="tutor-card">
      <div className="tutor-avatar">{tutor.avatar || '👤'}</div>
      <h3 className="tutor-name">{tutor.name}</h3>
      <div className="tutor-subjects">
        {Array.isArray(tutor.subjects) ? tutor.subjects.join(', ') : tutor.subjects}
      </div>
      <div className="tutor-rate">{tutor.rate} ₽/час</div>
      <Stars rating={tutor.rating} />
      <p className="tutor-bio">{tutor.bio}</p>
      <button className="book-btn" onClick={(e) => {
        e.preventDefault(); // Чтобы не срабатывал переход по ссылке Link
        if (!user) {
          alert('Войдите в аккаунт для записи!');
          return;
        }
        alert(`Запись к ${tutor.name}!`);
      }}>
        Записаться
      </button>
    </div>
  </Link>
);

const TutorsPage = ({ filterSubjects, setFilterSubjects }) => {
  const { user } = useAuth();
  
  // Локальные фильтры (цена и рейтинг)
  const [filterMinPrice, setFilterMinPrice] = useState(0);
  const [filterMaxPrice, setFilterMaxPrice] = useState(5000);
  const [filterRating, setFilterRating] = useState(0);
  
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Загрузка данных
  useEffect(() => {
    const fetchTutors = async () => {
      try {
        const res = await api.get('/auth/tutors');
        setTutors(res.data);
      } catch (err) {
        console.error('Failed to fetch tutors', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTutors();
  }, []);

  // Логика фильтрации
  const filteredTutors = tutors.filter(tutor => {
    const matchesPrice = tutor.rate >= filterMinPrice && tutor.rate <= filterMaxPrice;
    const matchesRating = tutor.rating >= filterRating;
    
    // Проверка предмета (учитываем, что в базе может быть массив или строка)
    const matchesSubject = filterSubjects.length === 0 || 
      filterSubjects.some(selectedSub => {
        const tutorSubs = Array.isArray(tutor.subjects) ? tutor.subjects : [tutor.subjects];
        return tutorSubs.some(s => s?.toLowerCase().includes(selectedSub.toLowerCase()));
      });

    return matchesPrice && matchesRating && matchesSubject;
  });

  if (loading) return <div className="loading">Загрузка репетиторов...</div>;

  return (
    <main className="main tutors-page-container">
      <aside className="filters">
        <div className="filter-group">
          <h3>Предметы</h3>
          {subjects.map(sub => (
            <label key={sub} className="filter-checkbox">
              <input
                type="checkbox"
                checked={filterSubjects.includes(sub)}
                onChange={(e) => {
                  const newFilters = e.target.checked
                    ? [...filterSubjects, sub]
                    : filterSubjects.filter(s => s !== sub);
                  setFilterSubjects(newFilters);
                }}
              />
              {sub}
            </label>
          ))}
          {filterSubjects.length > 0 && (
            <button className="reset-filters" onClick={() => setFilterSubjects([])}>
              Сбросить все
            </button>
          )}
        </div>

        <div className="filter-group price-range">
          <h3>Цена</h3>
          <div className="price-inputs">
             <label>От: <span>{filterMinPrice} ₽</span></label>
             <input type="range" min="0" max="5000" step="100" value={filterMinPrice} onChange={(e) => setFilterMinPrice(+e.target.value)} />
             <label>До: <span>{filterMaxPrice} ₽</span></label>
             <input type="range" min="0" max="5000" step="100" value={filterMaxPrice} onChange={(e) => setFilterMaxPrice(+e.target.value)} />
          </div>
        </div>

        <div className="filter-group">
          <h3>Минимальный рейтинг</h3>
          <input type="range" min="0" max="5" step="0.5" value={filterRating} onChange={(e) => setFilterRating(+e.target.value)} />
          <span>{filterRating} ⭐ и выше</span>
        </div>
      </aside>

      <section className="tutors-section">
        <div className="section-header">
          <h2>Найдено репетиторов: {filteredTutors.length}</h2>
        </div>
        
        {filteredTutors.length > 0 ? (
          <div className="tutors-grid">
            {filteredTutors.map((tutor) => (
              <TutorCard key={tutor.id} tutor={tutor} user={user} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>К сожалению, репетиторов по вашему запросу не найдено.</p>
            <button onClick={() => {
              setFilterSubjects([]);
              setFilterMinPrice(0);
              setFilterMaxPrice(5000);
              setFilterRating(0);
            }}>Сбросить все фильтры</button>
          </div>
        )}
      </section>
    </main>
  );
};

export default TutorsPage;
