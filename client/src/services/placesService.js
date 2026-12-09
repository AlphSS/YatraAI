import api from './api';

export const searchHotels = (params) => api.get('/api/places/hotels', { params });
export const searchRestaurants = (params) => api.get('/api/places/restaurants', { params });
export const searchAttractions = (params) => api.get('/api/places/attractions', { params });
export const searchHospitals = (params) => api.get('/api/places/hospitals', { params });
export const searchPolice = (params) => api.get('/api/places/police', { params });
export const searchPharmacies = (params) => api.get('/api/places/pharmacies', { params });
export const searchPlaces = (params) => api.get('/api/places/search', { params });
export const searchNearby = (type, params) => api.get(`/api/places/nearby/${type}`, { params });
