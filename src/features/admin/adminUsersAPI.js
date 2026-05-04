// ✅ src/features/admin/adminUsersAPI.js
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/admin";

const getAuthHeader = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

// جلب المستخدمين
export const fetchUsersFromAPI = async (token) => {
  const response = await axios.get(`${API_URL}/users`, getAuthHeader(token));
  return response.data;
};

// حذف مستخدم
export const deleteUserFromAPI = async (id, token) => {
  const response = await axios.delete(`${API_URL}/users/${id}`, getAuthHeader(token));
  return response.data;
};
