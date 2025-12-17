import api from './api';

export const artistService = {
  getAll: async () => {
    const response = await api.get('/artists/');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/artists/${id}/`);
    return response.data;
  },

  getMyProfile: async () => {
    const response = await api.get('/artists/me/');
    return response.data;
  },

  create: async (artistData) => {
    const response = await api.post('/artists/', artistData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  update: async (id, artistData) => {
    const response = await api.put(`/artists/${id}/`, artistData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getSongs: async (id) => {
    const response = await api.get(`/artists/${id}/songs/`);
    return response.data;
  },
};