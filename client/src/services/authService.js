import api from './api';

export const loginUser = (email, password) => api.post('/api/auth/login', { email, password });
export const registerUser = (data) => api.post('/api/auth/register', data);
export const getCurrentUser = () => api.get('/api/auth/me');
export const updateProfile = (data) => api.put('/api/auth/profile', data);
export const changePassword = (data) => api.put('/api/auth/change-password', data);
