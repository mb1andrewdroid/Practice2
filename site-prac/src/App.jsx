import React, { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ChatProvider } from './context/ChatContext';

// import { ChatProvider } from './context/ChatContext';


import Layout from './components/Layout';
import UserProfile from './components/UserProfile';
import Login from './components/Login';
import Register from './components/Register';
import Home from './Home';
import TutorsPage from './TutorsPage';
import TutorProfile from './components/TutorProfile';
import Messages from './pages/Messages';
import ChatsList from './pages/Chats';


const App = () => {
  // Создаем общий стейт фильтров здесь
  const [filterSubjects, setFilterSubjects] = useState([]);

  return (
    <div className="App">
      <AuthProvider>
        <ChatProvider>
          <Router>
            <Routes>
              <Route element={<Layout />}>
                {/* Передаем функцию установки фильтра в Home */}
                <Route index element={<Home setFilterSubjects={setFilterSubjects} />} />
                
                {/* Передаем ТЕКУЩИЙ стейт и функцию его изменения в TutorsPage */}
                <Route path="tutors" element={
                  <TutorsPage 
                    filterSubjects={filterSubjects} 
                    setFilterSubjects={setFilterSubjects} 
                  />
                } />
                
                <Route path="profile" element={<UserProfile />} />
                <Route path="tutor/:id" element={<TutorProfile />} />
<Route path="messages/:tutorId" element={<Messages />} />
                <Route path="chats" element={<ChatsList />} />
              </Route>
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
            </Routes>
          </Router>
        </ChatProvider>
      </AuthProvider>
    </div>
  );
};


export default App;

