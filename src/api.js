const api = (endpoint, options = {}) => {
  return fetch(`http://localhost:5000/api${endpoint}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
};

export { api };///