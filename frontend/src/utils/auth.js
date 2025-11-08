export const getAuthToken = () => {
  return localStorage.getItem('token');
};

export const getRole = () => {
  return localStorage.getItem('role');
};

export const getUsername = () => {
  return localStorage.getItem('username');
};

export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('refresh');
  localStorage.removeItem('role');
  localStorage.removeItem('username');
  window.location.href = '/login';
};
