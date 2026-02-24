const API_BASE = 'http://localhost:3000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

export const authService = {
  login: (email, password) =>
    fetch(`${API_BASE}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password })
    }).then(r => r.json()),

  register: (email, username, password) =>
    fetch(`${API_BASE}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, username, password })
    }).then(r => r.json()),

  logout: () => {
    localStorage.removeItem('token');
    return Promise.resolve({ success: true });
  },

  getCurrentUser: (userId) =>
    fetch(`${API_BASE}/users/${userId}/private`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    }).then(r => r.json()),
};

export const reviewsService = {
  getHotReviews: () =>
    fetch(`${API_BASE}/reviews/hot`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    }).then(r => r.json()),

  createReview: (reviewData) =>
    fetch(`${API_BASE}/reviews`, {
      method: 'POST',
      headers: getAuthHeaders(),
      credentials: 'include',
      body: JSON.stringify(reviewData)
    }).then(r => r.json()),
};

export const songsService = {
  getAll: () =>
    fetch(`${API_BASE}/songs`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    }).then(r => r.json()),
};

export const albumsService = {
  getAll: () =>
    fetch(`${API_BASE}/albums`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    }).then(r => r.json()),
};

export const artistsService = {
  getAll: () =>
    fetch(`${API_BASE}/artists`, {
      headers: getAuthHeaders(),
      credentials: 'include'
    }).then(r => r.json()),
};
