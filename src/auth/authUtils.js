// Getters
export const getToken = () => localStorage.getItem('token');
export const getRole = () => localStorage.getItem('role');
export const getUserId = () => localStorage.getItem('userId');
export const getUsername = () => localStorage.getItem('username');
export const getEmail = () => localStorage.getItem('email');

// Set all fields in localStorage after login
export const setAuthData = (token, role, id, username, email) => {
  localStorage.setItem('token', token);
  localStorage.setItem('role', role);
  localStorage.setItem('userId', id);
  localStorage.setItem('username', username);
  localStorage.setItem('email', email);
};

// Clear all
export const clearAuthData = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('userId');
  localStorage.removeItem('username');
  localStorage.removeItem('email');
};
