import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productsApi = {
  getAll: (params?: { page?: number; limit?: number; search?: string; category?: string }) =>
    api.get('/products', { params }),

  getById: (id: number) =>
    api.get(`/products/${id}`),

  getCategories: () =>
    api.get('/products/meta/categories'),
};

export const logosApi = {
  getAll: () =>
    api.get('/logos'),

  upload: (formData: FormData) =>
    api.post('/logos/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),

  delete: (id: number) =>
    api.delete(`/logos/${id}`),
};

export const cartApi = {
  get: (sessionId: string) =>
    api.get(`/cart/${sessionId}`),

  add: (data: any) =>
    api.post('/cart', data),

  update: (id: number, data: any) =>
    api.put(`/cart/${id}`, data),

  remove: (id: number) =>
    api.delete(`/cart/${id}`),

  clear: (sessionId: string) =>
    api.delete(`/cart/session/${sessionId}`),
};

export const ordersApi = {
  create: (data: any) =>
    api.post('/orders', data),

  getAll: (params?: { page?: number; limit?: number }) =>
    api.get('/orders', { params }),

  getByOrderNumber: (orderNumber: string) =>
    api.get(`/orders/${orderNumber}`),
};

export default api;
