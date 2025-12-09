import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { UserContext } from '../App';
import { api } from '../api';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { setUser } = useContext(UserContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await api('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password })
    });
    if (res.ok) {
      const data = await res.json();
      setUser(data);
      navigate('/profile');
    } else {
      const err = await res.json();
      setError(err.message || 'Ошибка регистрации');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card mt-5">
          <div className="card-body p-5">
            <h2 className="text-center mb-4">Регистрация</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Имя пользователя" value={username} onChange={e => setUsername(e.target.value)} required />
              </div>
              <div className="mb-3">
                <input type="email" className="form-control" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
              </div>
              <div className="mb-4">
                <input type="password" className="form-control" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary w-100">Создать аккаунт</button>
            </form>
            <p className="text-center mt-3 text-muted">
              Уже есть аккаунт? <Link to="/login" className="text-primary">Войти</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}