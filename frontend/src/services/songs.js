import api from './api';

export const songService = {
  getAll: async (params = {}) => {
    const response = await api.get('/songs/', { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/songs/${id}/`);
    return response.data;
  },

  getRecent: async () => {
    const response = await api.get('/songs/recent/');
    return response.data;
  },

  getPopular: async () => {
    const response = await api.get('/songs/popular/');
    return response.data;
  },

  create: async (songData) => {
    const response = await api.post('/songs/', songData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  update: async (id, songData) => {
    const response = await api.put(`/songs/${id}/`, songData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  delete: async (id) => {
    await api.delete(`/songs/${id}/`);
  },

  incrementPlay: async (id) => {
    const response = await api.post(`/songs/${id}/play/`);
    return response.data;
  },

  search: async (query) => {
    const response = await api.get('/songs/', {
      params: { search: query },
    });
    return response.data;
  },
};