import api from './api';

export const getWishlist = () => api.get('/api/wishlist');
export const addToWishlist = (data) => api.post('/api/wishlist', data);
export const removeFromWishlist = (id) => api.delete(`/api/wishlist/${id}`);
