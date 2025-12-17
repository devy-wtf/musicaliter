import api from './api';

const storeService = {
  getAll: async () => {
    const response = await api.get('/merch/');
    return response.data;
  },
  create: async (merchData) => {
    const response = await api.post('/merch/', merchData);
    return response.data;
  },
  delete: async (id) => {
    await api.delete(`/merch/${id}/`);
  }
};

export default storeService; 