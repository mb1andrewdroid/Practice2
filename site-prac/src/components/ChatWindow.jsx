import React, { useState, useEffect, useRef } from 'react';
import { useChat } from '../context/ChatContext';

import './UserProfile.css'; // Reuse styles

const ChatWindow = ({ tutorId, tutorName }) => {
  const { chats, currentTutorId, loadMessages, sendMessage, loading } = useChat();
  const currentMessages = chats[currentTutorId || ''] || [];
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (tutorId) loadMessages(tutorId);
  }, [tutorId, loadMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      sendMessage(tutorId, newMessage.trim());
      setNewMessage('');
    }
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h3>Чат с {tutorName || 'репетитором'}</h3>
      </div>
      <div className="messages-container">
        {loading ? (
          <div>Загрузка сообщений...</div>
        ) : currentMessages.length === 0 ? (
          <div className="no-messages">Нет сообщений. Напишите первым!</div>
        ) : (
          currentMessages.map((msg) => (
            <div key={msg.id} className={`message ${msg.sender_id === 1 ? 'sent' : 'received'}`}>
              <div className="message-content">{msg.content}</div>
              <div className="message-time">{new Date(msg.created_at).toLocaleTimeString()}</div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSend} className="message-form">
        <input
          id="chat-message"
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Введите сообщение..."
          className="message-input"
        />

        <button type="submit" className="send-btn" disabled={!newMessage.trim()}>
          Отправить
        </button>
      </form>
      <style jsx>{`
        .chat-window { max-width: 500px; height: 400px; border: 1px solid #ddd; border-radius: 10px; display: flex; flex-direction: column; }
        .chat-header { background: #f8f9fa; padding: 15px; border-radius: 10px 10px 0 0; }
        .messages-container { flex: 1; padding: 15px; overflow-y: auto; background: #fafafa; }
        .message { margin-bottom: 15px; }
        .message.sent { text-align: right; }
        .message.received { text-align: left; }
        .message-content { display: inline-block; max-width: 70%; padding: 10px 15px; border-radius: 18px; background: ${props => props.sent ? '#007bff' : '#e9ecef'}; color: black; }
        .message-time { font-size: 0.8em; opacity: 0.7; margin-top: 5px; }
        .message-form { padding: 15px; border-top: 1px solid #ddd; display: flex; gap: 10px; }
        .message-input { flex: 1; padding: 12px; border: 1px solid #ddd; border-radius: 25px; }
        .send-btn { padding: 12px 24px; background: #007bff; color: white; border: none; border-radius: 25px; cursor: pointer; }
        .no-messages { text-align: center; color: #6c757d; padding: 40px; }
      `}</style>
    </div>
  );
};

export default ChatWindow;

