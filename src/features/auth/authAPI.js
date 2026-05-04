import axios from 'axios';

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/auth',
  timeout: 10000,
});

// Interceptor لإضافة Authorization header تلقائيًا إن وُجد توكن
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const registerUser = async (userData) => {
  const response = await api.post('/register', userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post('/login', credentials);
  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post('/logout');
  localStorage.clear();

  return response.data;
};

export const fetchUser = async () => {
  const response = await api.get('/user');
  return response.data;
};

export const updateUserProfile = async (userData) => {
  const response = await api.put('/user/profile', userData);
  return response.data;
};
