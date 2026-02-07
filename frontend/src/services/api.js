import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const instance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const productsAPI = {
  getAll: () => instance.get('/products'),
  search: (query) => instance.get(`/products/search?q=${query}`),
};

export const cartAPI = {
  get: () => instance.get('/cart'),
  addItem: (item) => instance.post('/cart/add', item),
  updateItem: (item) => instance.put('/cart/update', item),
  removeItem: (item) => instance.delete('/cart/remove', { data: item }),
  clear: () => instance.delete('/cart/clear'),
};

export const ordersAPI = {
  create: (order) => instance.post('/orders/create', order),
  getByUserId: () => instance.get('/orders/user'),
  getById: (id) => instance.get(`/orders/${id}`),
  validateCoupon: (data) => instance.post('/orders/validate-coupon', data),
};

export const authAPI = {
  login: (credentials) => instance.post('/auth/login', credentials),
  register: (userData) => instance.post('/auth/register', userData),
};

export const paymentAPI = {
  getKeys: () => instance.get('/payment/keys'),
  createRazorpayOrder: (data) => instance.post('/payment/razorpay/create-order', data),
  verifyRazorpayPayment: (data) => instance.post('/payment/razorpay/verify-payment', data),
};

export const deliveryAPI = {
  track: (id) => instance.get(`/delivery/track/${id}`),
};