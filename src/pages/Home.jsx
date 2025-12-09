import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api } from '../api';

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('search') || '';

  useEffect(() => {
    api(`/blogs?search=${search}`)
      .then(res => res.json())
      .then(setBlogs);
  }, [search]);

  return (
    <div>
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold mb-3">NEXUS Blog</h1>
        <p className="lead text-muted">Современная платформа для твоих идей</p>
      </div>

      <div className="row justify-content-center mb-5">
        <div className="col-lg-8">
          <input
            type="text"
            className="form-control form-control-lg text-center"
            placeholder="Поиск по блогам..."
            value={search}
            onChange={(e) => setSearchParams({ search: e.target.value })}
          />
        </div>
      </div>

      <div className="row g-4">
        {blogs.length === 0 ? (
          <div className="col-12 text-center py-5">
            <p className="text-muted fs-4">Блогов не найдено</p>
          </div>
        ) : (
          blogs.map(blog => (
            <div key={blog._id} className="col-md-6 col-lg-4">
              <div className="card h-100">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex align-items-center mb-3">
                    <div className="avatar me-3">{blog.author.username[0].toUpperCase()}</div>
                    <div>
                      <h6 className="mb-0">{blog.author.username}</h6>
                      <small className="text-muted">{new Date(blog.createdAt).toLocaleDateString()}</small>
                    </div>
                  </div>
                  <h5 className="card-title">{blog.title}</h5>
                  <p className="text-muted flex-grow-1">{blog.content.substring(0, 120)}...</p>
                  <Link to={`/blog/${blog._id}`} className="btn btn-primary mt-auto">Читать</Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}