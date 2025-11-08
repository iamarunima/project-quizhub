import * as api from '../api/api';

export const register = async (formData) => {
  try {
    const response = await api.register(formData);
    console.log('Register response:', response);
    
    // Check if response has access token
    if (response && response.access) {
      localStorage.setItem('token', response.access);
      if (response.refresh) {
        localStorage.setItem('refresh', response.refresh);
      }
      if (response.role) {
        localStorage.setItem('role', response.role);
      }
      if (response.username) {
        localStorage.setItem('username', response.username);
      }
      return response;
    } else {
      throw new Error('Invalid response from server');
    }
  } catch (error) {
    console.error('Register API error:', error);
    // Return the error data in a consistent format
    if (error.response) {
      throw error.response.data;
    } else if (error.request) {
      throw { error: 'Network error. Please check your connection.' };
    } else {
      throw { error: error.message || 'An unexpected error occurred' };
    }
  }
};

export const login = async (formData) => {
  try {
    const response = await api.login(formData);
    console.log('Login response:', response);
    
    // Check if response has access token
    if (response && response.access) {
      localStorage.setItem('token', response.access);
      if (response.refresh) {
        localStorage.setItem('refresh', response.refresh);
      }
      if (response.role) {
        localStorage.setItem('role', response.role);
      }
      if (response.username) {
        localStorage.setItem('username', response.username);
      }
      return response;
    } else {
      throw new Error('Invalid response from server');
    }
  } catch (error) {
    console.error('Login API error:', error);
    // Return the error data in a consistent format
    if (error.response) {
      throw error.response.data;
    } else if (error.request) {
      throw { error: 'Network error. Please check your connection.' };
    } else {
      throw { error: error.message || 'An unexpected error occurred' };
    }
  }
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('refresh');
  localStorage.removeItem('role');
  localStorage.removeItem('username');
};

export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

export const getRole = () => {
  return localStorage.getItem('role');
};

export const getUsername = () => {
  return localStorage.getItem('username');
};
