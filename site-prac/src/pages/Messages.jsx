import React, { useEffect } from 'react';
import { useParams, Outlet, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ChatWindow from '../components/ChatWindow';
import { useChat } from '../context/ChatContext';



const Messages = ({ tutor }) => {
  const { tutorId } = useParams();
  const { user } = useAuth();
  const { setCurrentTutorId, loadMessages, chats } = useChat();

  useEffect(() => {
    setCurrentTutorId(tutorId);
    if (tutorId && !chats[tutorId]) {
      loadMessages(tutorId);
    }
  }, [tutorId, setCurrentTutorId, loadMessages, chats]);

  //const navigate = useNavigate();
  //const goTutors = () => navigate('/tutors');
  
  if (!user) {
    return <div>Войдите для чата</div>;
  }

  // Loading handled by ChatWindow

  return (
    <div className="messages-page">
      <header className="chat-header">
        <h1>Чат с репетитором #{tutorId}</h1>
<Link to={`/tutor/${tutorId}`} className="tutor-card-link">
  <button className="back-btn">← Назад</button>
</Link>

      </header>
      <ChatWindow tutorId={tutorId} />
    </div>
  );
};


export default Messages;

