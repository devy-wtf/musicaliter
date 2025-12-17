import api from './api';

export const discussionService = {
  getAll: async () => {
    const response = await api.get('/discussions/');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/discussions/${id}/`);
    return response.data;
  },

  getRecent: async () => {
    const response = await api.get('/discussions/recent/');
    return response.data;
  },

  create: async (discussionData) => {
    const response = await api.post('/discussions/', discussionData);
    return response.data;
  },

  update: async (id, discussionData) => {
    const response = await api.put(`/discussions/${id}/`, discussionData);
    return response.data;
  },

  delete: async (id) => {
    await api.delete(`/discussions/${id}/`);
  },

  like: async (id) => {
    const response = await api.post(`/discussions/${id}/like/`);
    return response.data;
  },

  addComment: async (id, content) => {
    const response = await api.post(`/discussions/${id}/add_comment/`, {
      content,
    });
    return response.data;
  },
};