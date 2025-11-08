import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth endpoints
export const register = async (data) => {
  const response = await api.post('auth/register/', data);
  return response.data;
};

export const login = async (data) => {
  const response = await api.post('auth/login/', data);
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get('auth/profile/');
  return response.data;
};

// Category endpoints
export const getCategories = async () => {
  const response = await api.get('categories/');
  return response.data;
};

export const createCategory = async (data) => {
  const response = await api.post('categories/', data);
  return response.data;
};

export const deleteCategory = async (id) => {
  const response = await api.delete(`categories/${id}/`);
  return response.data;
};

// Question endpoints
export const getQuestions = async (categoryId) => {
  const response = await api.get(`question/${categoryId}/`);
  return response.data;
};

export const createQuestion = async (data) => {
  const response = await api.post('question/', data);
  return response.data;
};

// Attempt endpoints
export const submitQuiz = async (data) => {
  const response = await api.post('attempt/', data);
  return response.data;
};

export const getAttemptHistory = async () => {
  const response = await api.get('attempts/user/');
  return response.data;
};

// Admin endpoints
export const getAdminOverview = async () => {
  const response = await api.get('admin/overview/');
  return response.data;
};

export const getAllStudents = async () => {
  const response = await api.get('admin/students/');
  return response.data;
};

export const getAllAttempts = async () => {
  const response = await api.get('admin/attempts/');
  return response.data;
};

// Test endpoint
export const testConnection = async () => {
  const response = await api.get('test/');
  return response.data;
};

export default api;

