import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useChat } from '../context/ChatContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';

const ChatsList = () => {
  const { chats } = useChat();
  const { user } = useAuth();
  const [tutorInfo, setTutorInfo] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && chats) {
      const tutorIds = Object.keys(chats);
      setLoading(true);
      Promise.all(
        tutorIds.map(id => api.get(`/auth/tutor/${id}`).then(res => ({ id, tutor: res.data })).catch(() => ({ id, tutor: { name: `Репетитор ${id}` }})))
      ).then(infos => {
        const infoMap = {};
        infos.forEach(({ id, tutor }) => infoMap[id] = tutor);
        setTutorInfo(infoMap);
        setLoading(false);
      });
    }
  }, [chats, user]);

  if (!user) return <div>Войдите для просмотра чатов</div>;

  const tutorIds = Object.keys(chats);

  if (loading) return <div>Загрузка чатов...</div>;
  if (tutorIds.length === 0) return (
    <div className="empty-chats">
      <h2>Мои чаты</h2>
      <p>Начните чат с репетитором на его странице!</p>
      <Link to="/tutors" className="start-chat-btn">Найти репетитора</Link>
    </div>
  );

  return (
    <div className="chats-list">
      <h2>Мои чаты ({tutorIds.length})</h2>
      <div className="chat-items">
        {tutorIds.map(id => {
          const tutor = tutorInfo[id];
          const messages = chats[id];
          const lastMsg = messages[messages.length - 1];
          return (
            <Link key={id} to={`/messages/${id}`} className="chat-item">
              <div className="chat-header">
                <h3>{tutor?.name || `Репетитор ${id}`}</h3>
                <span className="chat-preview">{lastMsg?.content?.slice(0, 50)}...</span>
              </div>
              <div className="chat-meta">
                <span>{tutor?.subjects || 'Не указано'}</span>
                <span className="msg-count">{messages.length} сообщений</span>
              </div>
            </Link>
          );
        })}
      </div>
      <style jsx>{`
        .chats-list { max-width: 600px; margin: 0 auto; padding: 20px; }
        .chat-items { display: flex; flex-direction: column; gap: 10px; }
        .chat-item { display: block; text-decoration: none; color: inherit; padding: 15px; border: 1px solid #ddd; border-radius: 10px; background: white; transition: box-shadow 0.2s; }
        .chat-item:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
        .chat-header h3 { margin: 0 0 5px 0; font-size: 1.2em; }
        .chat-preview { color: #666; font-size: 0.9em; }
        .chat-meta { display: flex; justify-content: space-between; margin-top: 10px; font-size: 0.85em; color: #888; }
        .msg-count { background: #007bff; color: white; padding: 2px 8px; border-radius: 12px; font-size: 0.8em; }
        .empty-chats { text-align: center; padding: 60px 20px; }
        .start-chat-btn { display: inline-block; padding: 12px 24px; background: #007bff; color: white; text-decoration: none; border-radius: 25px; margin-top: 20px; }
      `}</style>
    </div>
  );
};

export default ChatsList;

