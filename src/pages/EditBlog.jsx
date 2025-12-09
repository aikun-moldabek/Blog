import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../api';

export default function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api(`/blogs/${id}`)
      .then(res => res.json())
      .then(data => {
        setTitle(data.title);
        setContent(data.content);
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api(`/blogs/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ title, content })
    });
    navigate('/profile');
  };

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>;

  return (
    <div className="row justify-content-center">
      <div className="col-lg-9">
        <div className="card">
          <div className="card-body p-5">
            <h2 className="mb-4">Редактировать пост</h2>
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
                <button type="submit" className="btn btn-primary btn-lg">Сохранить</button>
                <Link to="/profile" className="btn btn-secondary btn-lg">Отмена</Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}