import api from './api';

export const createTrip = (data) => api.post('/api/trips', data);
export const getTrips = (params) => api.get('/api/trips', { params });
export const getTrip = (id) => api.get(`/api/trips/${id}`);
export const updateTrip = (id, data) => api.put(`/api/trips/${id}`, data);
export const deleteTrip = (id) => api.delete(`/api/trips/${id}`);
