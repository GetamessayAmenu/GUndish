/**
 * Authentication utility functions
 */

// Save token and user data to localStorage
export const saveAuth = (token, user) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

// Get token from localStorage
export const getToken = () => {
  return localStorage.getItem('token');
};

// Get user from localStorage
export const getUser = () => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

// Clear authentication data
export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Check if user is authenticated
export const isAuthenticated = () => {
  return !!getToken();
};

// Check if user has specific role
export const hasRole = (role) => {
  const user = getUser();
  return user?.role === role;
};

// Check if user is seller or admin
export const isSeller = () => {
  const user = getUser();
  return user?.role === 'SELLER' || user?.role === 'ADMIN';
};

// Check if user is admin
export const isAdmin = () => {
  return hasRole('ADMIN');
};
