import React, { createContext, useContext, useState, useCallback } from 'react';
import { api } from '../utils/api';

const ChatContext = createContext();
export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }) => {
  const [currentChat, setCurrentChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const [chats, setChats] = useState({});
  const [currentTutorId, setCurrentTutorId] = useState(null);

  // LOAD MESSAGES
  const loadMessages = useCallback(async (tutorId) => {
    if (!tutorId) return;

    setLoading(true);
    try {
      const res = await api.get(`/messages/tutor/${tutorId}`);
      setChats(prev => ({...prev, [tutorId]: res.data || []}));
    } catch (err) {
      console.error('Load messages:', err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // SEND MESSAGE
  const sendMessage = useCallback(async (tutorId, content) => {
    if (!tutorId || !content) return;

    try {
      const res = await api.post(`/messages/tutor/${tutorId}`, {
        content,
      });

      // оптимистичное обновление
      setChats(prev => {
        const newChats = {...prev};
        newChats[tutorId] = [...(newChats[tutorId] || []), res.data];
        return newChats;
      });

    } catch (err) {
      console.error('Send message:', err.response?.data || err.message);
    }
  }, []);

  return (
    <ChatContext.Provider
      value={{
        currentChat,
        setCurrentChat,
        messages,
        setMessages,
        loadMessages,
        sendMessage,
        loading,
        chats,
        currentTutorId,
        setCurrentTutorId,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};
