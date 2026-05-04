import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/admin";

const getAuthHeader = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const fetchAdminCourses = async (token) => {
  return await axios.get(`${API_URL}/courses`, getAuthHeader(token));
};

export const createCourse = async (courseData, token) => {
  return await axios.post(`${API_URL}/courses`, courseData, getAuthHeader(token));
};

export const updateCourse = async (id, courseData, token) => {
  return await axios.put(`${API_URL}/courses/${id}`, courseData, getAuthHeader(token));
};

export const deleteCourse = async (id, token) => {
  return await axios.delete(`${API_URL}/courses/${id}`, getAuthHeader(token));
};
