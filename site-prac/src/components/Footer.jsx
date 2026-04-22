import React from 'react';
import { Link } from 'react-router-dom';
import './UserProfile.css'; // reuse some styles or create Footer.css

const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <div className="footer-section">
        <h4>Репетиторы</h4>
        <Link to="/">Главная</Link><br />
        <Link to="/tutors">Репетиторы</Link><br />
        <Link to="/subjects">Предметы</Link>
      </div>
      <div className="footer-section">
        <h4>Аккаунт</h4>
        <Link to="/profile">Профиль</Link><br />
        <Link to="/chats">Чаты</Link><br />
        <Link to="/login">Войти</Link>
      </div>
      <div className="footer-section">
        <h4>Контакты</h4>
        <p>support@repetitor.ru</p>
        <p>+7 (495) 123-45-67</p>
        <p>Москва, 2026</p>
      </div>
    </div>
    <div className="footer-bottom">
      © 2026 Репетиторы. Все права защищены.
    </div>
    <style jsx>{`
      .footer {
        background: #2c3e50;
        color: white;
        padding: 40px 20px 20px;
        margin-top: 60px;
      }
      .footer-content {
        max-width: 1200px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 30px;
      }
      .footer-section h4 {
        margin-bottom: 15px;
        color: #3498db;
      }
      .footer-section Link {
        display: block;
        color: #bdc3c7;
        text-decoration: none;
        margin-bottom: 8px;
        transition: color 0.3s;
      }
      .footer-section Link:hover {
        color: white;
      }
      .footer-bottom {
        text-align: center;
        padding-top: 30px;
        border-top: 1px solid #34495e;
        margin-top: 30px;
        color: #95a5a6;
      }
    `}</style>
  </footer>
);

export default Footer;

