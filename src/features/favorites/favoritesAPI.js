// favoritesAPI.js
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api';

export const fetchFavoritesAPI = async (token) => {
  if (!token) throw new Error('No token found');
  const response = await axios.get(`${API_URL}/favorites`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.data;
};

export const addToFavoritesAPI = async (courseId, token) => {
  if (!token) throw new Error('No token found');
  const response = await axios.post(
    `${API_URL}/favorites/${courseId}`,
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return response.data.data;
};

export const removeFromFavoritesAPI = async (courseId, token) => {
  if (!token) throw new Error('No token found');
  await axios.delete(`${API_URL}/favorites/${courseId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};
