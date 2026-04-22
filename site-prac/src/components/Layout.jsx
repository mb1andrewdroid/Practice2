import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Footer from './Footer';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const goHome = () => navigate('/');
  const goTutors = () => navigate('/tutors');
  const goProfile = () => navigate('/profile');
  const goLogin = () => navigate('/login');

  return (
    <div>
      <header className="header">
        <div className="logo" onClick={goHome}>
          🎓 Репетиторы
        </div>

        <nav className="nav">
          <button className="nav-btn" onClick={goHome}>Главная</button>
          <button className="nav-btn" onClick={goTutors}>Репетиторы</button>
          {user ? (
            <>
              <button className="nav-btn" onClick={goProfile}>Профиль</button>
              <button onClick={logout} className="logout-btn">Выйти ({user.name})</button>
            </>
          ) : (
            <button className="login-btn" onClick={goLogin}>Войти</button>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <Footer />

    </div>
  );
};

export default Layout;

