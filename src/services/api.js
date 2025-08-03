import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fluxo.anapolino.com.br/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

export default {
  getCategories() {
    return api.get('/categories');
  },
  getBusinessesByCategory(categoryId) {
    return api.get(`/businesses?category=${categoryId}`);
  },
  getBusinessDetail(businessId) {
    return api.get(`/businesses/${businessId}`);
  },
  getListings(categoryId = null, page = 1) {
    const params = { page };
    if (categoryId) {
      params.category = categoryId;
    }
    return api.get('/listings', { params });
  },
};