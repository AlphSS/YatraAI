import api from './api';

export const sendSOS = (data) => api.post('/api/emergency/send-sos', data);
export const getContacts = () => api.get('/api/contacts');
export const addContact = (data) => api.post('/api/contacts', data);
export const updateContact = (id, data) => api.put(`/api/contacts/${id}`, data);
export const deleteContact = (id) => api.delete(`/api/contacts/${id}`);
