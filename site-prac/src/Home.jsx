import React from 'react';
import { useNavigate } from 'react-router-dom'; // Импортируем хук навигации
import StatsSection from './StatsSection';
import SubjectsSection from './SubjectsSection';
import CooperationSection from './CooperationSection';
import HelpSection from './HelpSection';
import FaqSection from './FaqSection';
import LoginCTA from './LoginCTA';

const Home = ({ setFilterSubjects }) => {
  const navigate = useNavigate(); // Создаем функцию навигации

  return (
    <>
      <StatsSection />
      {/* Передаем только функцию фильтрации */}
      <SubjectsSection setFilterSubjects={setFilterSubjects} />
      
      <section className="hero">
        <div className="hero-content">
          <h1>Найдите идеального репетитора</h1>
          <p>Поиск по предметам, городу и цене. Быстро и удобно.</p>
          <form className="search-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <div className="form-group">
                <label>Предмет</label>
                <select onChange={(e) => setFilterSubjects([e.target.value])}>
                  <option value="">Все предметы</option>
                  <option value="Английский язык">Английский язык</option>
                  <option value="Математика">Математика</option>
                  <option value="Русский язык">Русский язык</option>
                  <option value="Информатика">Информатика</option>
                  <option value="Математика">Математика</option>
                  <option value="Обществознание">Обществознание</option>
                  <option value="Физика">Физика</option>
                  <option value="Химия">Химия</option>
                  <option value="История">История</option>
                  <option value="Литература">Литература</option>
                  <option value="Биология">Биология</option>
                  <option value="География">География</option>
                </select>
              </div>
              <div className="form-group">
                <label>Город</label>
                <input type="text" placeholder="Введите город" />
              </div>
              {/* Используем navigate вместо setPage */}
<button className="search-btn" onClick={() => navigate('/tutors')}>
  Найти
</button>

            </div>
          </form>
        </div>
      </section>
      
      <HelpSection />
      <CooperationSection />
      <FaqSection />
      <LoginCTA />
    </>
  );
};

export default Home;
