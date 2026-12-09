import api from './api';

export const getWeather = (params) => api.get('/api/weather', { params });
