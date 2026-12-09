import api from './api';

export const generateTripPlan = (data) => api.post('/api/ai/generate-trip', data);
export const chatWithAssistant = (data) => api.post('/api/ai/chat', data);
export const getHiddenGems = (data) => api.post('/api/ai/hidden-gems', data);
