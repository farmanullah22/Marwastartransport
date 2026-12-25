import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('fleetora_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
      localStorage.removeItem('fleetora_admin_token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export function resolveAssetUrl(url) {
  if (!url) return '/images/isuzu-front.webp';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('/images/') || url.startsWith('/videos/')) {
    return url;
  }
  if (url.startsWith('/uploads/')) {
    const apiBase = import.meta.env.VITE_API_URL;
    if (apiBase && apiBase.startsWith('http')) {
      const origin = apiBase.replace(/\/api\/?$/, '');
      return `${origin}${url}`;
    }
  }
  return url;
}

export default api;
