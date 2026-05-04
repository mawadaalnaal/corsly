import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api';

export const addRecommendation = async (data, token) => {
  const response = await axios.post(`${API_URL}/recommendations`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
