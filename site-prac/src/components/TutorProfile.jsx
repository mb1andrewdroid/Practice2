import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { FiArrowLeft, FiPhone, FiMail, FiClock } from 'react-icons/fi';
import './TutorProfile.css';

const TutorProfile = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTutor = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/auth/tutor/${id}`);
        setTutor(res.data);
      } catch (err) {
        console.error('Tutor fetch error', err);
      }
      setLoading(false);
    };
    fetchTutor();
  }, [id]);

  if (loading) return <div className="loading">Загрузка...</div>;
  if (!tutor) return <div>Репетитор не найден</div>;

  const Stars = ({ rating }) => Array(5).fill('⭐').map((star, i) => (
    <span key={i} style={{ color: i < rating ? '#f39c12' : '#bdc3c7' }}>{star}</span>
  ));

  return (
    <div className="tutor-profile">
      <header className="tutor-header">
        <Link to="/tutors" className="back-btn">
          <FiArrowLeft /> Назад к списку
        </Link>
      </header>
      <div className="tutor-profile-container">
        <div className="tutor-main">
          <div className="tutor-avatar-large">{tutor.avatar}</div>
          <div className="tutor-info">
            <h1 className="tutor-name-large">{tutor.name}</h1>
            <Stars rating={tutor.rating} />
            <div className="tutor-subjects-large">{tutor.subjects}</div>
            <div className="tutor-city">{tutor.city}</div>
          </div>
        </div>
        <div className="tutor-actions">
          <button className="book-large-btn" disabled={!user}>
            {user ? `Записаться (${tutor.rate} ₽/час)` : 'Войдите для записи'}
          </button>
          {user && (
            <button className="chat-btn" onClick={() => window.location.href=`/messages/${tutor.id}`}>
              Написать сообщение
            </button>
          )}

        </div>
        <div className="tutor-details">
          <div className="tutor-bio-large">{tutor.bio}</div>
          <div className="tutor-meta">
            <div className="tutor-item">
              <FiClock /> <span>{tutor.rate} ₽/час</span>
            </div>
            {/* Add more: phone, email if in DB */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorProfile;

