import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import './UserProfile.css';

const UserProfile = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    subjects: '',
    rate: '',
    city: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const normalizeProfileResponse = (res) => {
    const data = res?.data || {};
    return data.profile || data.user || data.account || data;
  };



  const fetchProfile = async () => {
  try {
    setLoading(true);
    const res = await api.get('/auth/profile');

    const data = normalizeProfileResponse(res);

    if (!data || Object.keys(data).length === 0) {
      setError('Профиль не найден');
      setProfile(null);
    } else {
      setProfile(data);
      setFormData({
        name: data.name || '',
        email: data.email || '',
        bio: data.bio || '',
        subjects: Array.isArray(data.subjects)
          ? data.subjects.join(', ')
          : data.subjects || '',
        rate: data.rate || '',
        city: data.city || ''
      });
      setError('');
    }
  } catch (err) {
    console.error('Ошибка загрузки профиля:', err);
    setError('Ошибка при загрузке профиля');
    setProfile(null);
  } finally {
    setLoading(false);
  }
};


 useEffect(() => {
  if (user) fetchProfile();
}, [user]);

  const handleEdit = () => {
    setEditing(true);
  };

  const handleCancel = () => {
    setEditing(false);
    fetchProfile();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put('/auth/profile', formData);

      setProfile({ ...profile, ...formData });
      setEditing(false);
      alert('Профиль обновлен!');
      setError('');
    } catch (err) {
      console.error('Ошибка обновления:', err);
      setError('Не удалось обновить профиль');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (loading) return <div className="loading">Загрузка профиля...</div>;
  if (!user) return <div>Пожалуйста, войдите в аккаунт.</div>;

  return (
    <div className="user-profile">
      <h1>Мой профиль</h1>
      {error && <div className="error">{error}</div>}

      {profile ? (
        <div className="profile-display">
          <div className="profile-avatar">👤</div>
          <h2>{profile.name}</h2>
          <p>{profile.email}</p>
          {profile.bio && <p>{profile.bio}</p>}
          {profile.subjects && (
            <p>
              <strong>Предметы:</strong>{' '}
              {Array.isArray(profile.subjects) ? profile.subjects.join(', ') : profile.subjects}
            </p>
          )}
          {profile.rate && <p><strong>Ставка:</strong> {profile.rate} ₽/час</p>}
          {profile.city && <p><strong>Город:</strong> {profile.city}</p>}
          <div className="profile-actions">
            <button className="edit-btn" onClick={handleEdit}>Редактировать</button>
            <button className="logout-btn" onClick={logout}>Выйти</button>
            <Link to="/chats" className="chats-btn">Чаты</Link>
          </div>
        </div>
      ) : (
        <p>Профиль пуст. Заполните данные.</p>
      )}

      {editing && (
        <form onSubmit={handleSubmit} className="profile-form">
          <div className="form-group">
            <label>Имя:</label>
            <input id="profile-name" name="name" value={formData.name} onChange={handleChange} required />

          </div>
          <div className="form-group">
            <label>Email:</label>
            <input id="profile-email" name="email" type="email" value={formData.email} onChange={handleChange} required />

          </div>
          <div className="form-group">
            <label>Био:</label>
            <textarea id="profile-bio" name="bio" value={formData.bio} onChange={handleChange} />

          </div>
          <div className="form-group">
            <label>Предметы (через запятую):</label>
            <input id="profile-subjects" name="subjects" value={formData.subjects} onChange={handleChange} />

          </div>
          <div className="form-group">
            <label>Ставка (₽/час):</label>
            <input id="profile-rate" name="rate" type="number" value={formData.rate} onChange={handleChange} />

          </div>
          <div className="form-group">
            <label>Город:</label>
            <input id="profile-city" name="city" value={formData.city} onChange={handleChange} />

          </div>
          <div className="form-actions">
            <button type="submit" className="save-btn">Сохранить</button>
            <button type="button" className="cancel-btn" onClick={handleCancel}>Отмена</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default UserProfile;
