import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/admin";

const getAuthHeader = (token) => ({
  headers: { Authorization: `Bearer ${token}` },
});

export const fetchAdminRecommendations = async (token) => {
  const response = await axios.get(`${API_URL}/recommendations`, getAuthHeader(token));
  return response.data.data;  // فقط المصفوفة
};

export const approveRecommendationAPI = async (id, token) => {
  const response = await axios.post(`${API_URL}/recommendations/${id}/approve`, {}, getAuthHeader(token));
  return response.data;
};

export const rejectRecommendationAPI = async (id, token) => {
  const response = await axios.post(`${API_URL}/recommendations/${id}/reject`, {}, getAuthHeader(token));
  return response.data;
};

export const deleteRecommendationAPI = async (id, token) => {
  const response = await axios.delete(`${API_URL}/recommendations/${id}`, getAuthHeader(token));
  return response.data;
};
