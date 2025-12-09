import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { UserContext } from '../App';
import { api } from '../api';

export default function BlogDetail() {
  const { id } = useParams();
  const { user } = useContext(UserContext);
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    api(`/blogs/${id}`).then(r => r.json()).then(setBlog);
    api(`/blogs/${id}/comments`).then(r => r.json()).then(setComments);
  }, [id]);

  const addComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const res = await api(`/blogs/${id}/comments`, {
      method: 'POST',
      body: JSON.stringify({ text: newComment })
    });
    if (res.ok) {
      const comment = await res.json();
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  if (!blog) return <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>;

  return (
    <div className="row justify-content-center">
      <div className="col-lg-9">
        <div className="card mb-5">
          <div className="card-body p-5">
            <div className="d-flex align-items-center mb-4">
              <div className="avatar me-3">{blog.author.username[0].toUpperCase()}</div>
              <div>
                <h5 className="mb-0">{blog.author.username}</h5>
                <small className="text-muted">{new Date(blog.createdAt).toLocaleDateString('ru-RU')}</small>
              </div>
            </div>
            <h1 className="display-5 fw-bold mb-4">{blog.title}</h1>
            <div className="lead fs-4" style={{ lineHeight: '1.8' }}>
              {blog.content.split('\n').map((p, i) => <p key={i} className="mb-4">{p || <br/>}</p>)}
            </div>
          </div>
        </div>

        <h3 className="mb-4">Комментарии ({comments.length})</h3>

        {user ? (
          <div className="card mb-4">
            <div className="card-body">
              <form onSubmit={addComment}>
                <textarea
                  className="form-control mb-3"
                  rows="3"
                  placeholder="Ваш комментарий..."
                  value={newComment}
                  onChange={e => setNewComment(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary">Отправить</button>
              </form>
            </div>
          </div>
        ) : (
          <div className="alert alert-info">
            <Link to="/login">Войдите</Link>, чтобы оставить комментарий
          </div>
        )}

        {comments.map(c => (
          <div key={c._id} className="card mb-3">
            <div className="card-body">
              <div className="d-flex align-items-start">
                <div className="avatar me-3">{c.author.username[0].toUpperCase()}</div>
                <div className="flex-grow-1">
                  <strong>{c.author.username}</strong>
                  <small className="text-muted ms-2">
                    {new Date(c.createdAt).toLocaleDateString()} в {new Date(c.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </small>
                  <p className="mt-2 mb-0">{c.text}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}