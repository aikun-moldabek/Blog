import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../App';

export default function Navbar() {
  const { user, setUser } = useContext(UserContext);

  const logout = () => {
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    setUser(null);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ background: 'rgba(15, 23, 42, 0.95)', backdropFilter: 'blur(10px)' }}>
      <div className="container">
        <Link  className="navbar-brand-dark fw-bold fs-3" to="/">NEXUS</Link>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto align-items-center">
            {user ? (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown">
                  <div className="avatar me-2">{user.username[0].toUpperCase()}</div>
                  <span>{user.username}</span>
                </a>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><Link className="dropdown-item" to="/profile">Профиль</Link></li>
                  <li><Link className="dropdown-item" to="/blog/create">Новый пост</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item text-danger" onClick={logout}>Выйти</button></li>
                </ul>
              </li>
            ) : (
              <>
                <li><Link className="btn btn-outline-dark me-2" to="/login">Войти</Link></li>
                <li><Link className="btn btn-primary" to="/register">Регистрация</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}