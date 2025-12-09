import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../App';
import { api } from '../api';

export default function Profile() {
  const { user } = useContext(UserContext);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    api('/blogs')
      .then(res => res.json())
      .then(data => setBlogs(data.filter(b => b.author._id === user._id)));
  }, [user]);

  const deleteBlog = async (id) => {
    if (window.confirm('Удалить пост?')) {
      await api(`/blogs/${id}`, { method: 'DELETE' });
      setBlogs(blogs.filter(b => b._id !== id));
    }
  };

  return (
    <div>
      <div className="card mb-5">
        <div className="card-body text-center">
          <div className="avatar mx-auto mb-3" style={{width: '100px', height: '100px', fontSize: '2.5rem'}}>
            {user.username[0].toUpperCase()}
          </div>
          <h1 className="h3">{user.username}</h1>
          <p className="text-muted">{user.email}</p>
          <Link to="/blog/create" className="btn btn-primary btn-lg">Написать пост</Link>
        </div>
      </div>

      <h2 className="mb-4">Мои посты</h2>
      <div className="row g-4">
        {blogs.map(blog => (
          <div key={blog._id} className="col-md-6">
            <div className="card">
              <div className="card-body">
                <h5>{blog.title}</h5>
                <p className="text-muted small">{new Date(blog.createdAt).toLocaleDateString()}</p>
                <div className="d-flex gap-2">
                  <Link to={`/blog/edit/${blog._id}`} className="btn btn-outline-primary btn-sm">Редактировать</Link>
                  <button onClick={() => deleteBlog(blog._id)} className="btn btn-outline-danger btn-sm">Удалить</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}