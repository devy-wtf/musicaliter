import api from './api';

export const showsService = {
  getAll: async () => {
    const response = await api.get('/shows/');
    
    return Array.isArray(response.data) ? response.data : (response.data.results || []);
  },
  create: async (showData) => {
    const response = await api.post('/shows/', showData);
    return response.data;
  }
};