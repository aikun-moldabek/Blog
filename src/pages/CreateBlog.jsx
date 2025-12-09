import { useState, useEffect, useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { UserContext } from '../App';
import { api } from '../api';
import { Link } from 'react-router-dom';

export default function CreateBlog() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();
  const { user } = useContext(UserContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api('/blogs', {
      method: 'POST',
      body: JSON.stringify({ title, content })
    });
    navigate('/profile');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-9">
        <div className="card">
          <div className="card-body p-5">
            <h2 className="mb-4">Новый пост</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Заголовок"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <textarea
                  className="form-control"
                  rows="15"
                  placeholder="Содержание..."
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  required
                />
              </div>
              <div className="d-flex gap-3">
                <button type="submit" className="btn btn-primary btn-lg">Опубликовать</button>
                <Link to="/profile" className="btn btn-secondary btn-lg">Отмена</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}