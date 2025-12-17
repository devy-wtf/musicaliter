import api from './api';

export const authService = {
  register: async (userData) => {
    const response = await api.post('/auth/register/', userData);
    return response.data;
  },

  login: async (credentials) => {
    const response = await api.post('/auth/login/', credentials);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/users/me/');  
    return response.data;
  },

  
  updateProfile: async (userData) => {
    const response = await api.patch('/users/me/', userData);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },
};