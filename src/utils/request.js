import axios from 'axios';

const service = axios.create({
  baseURL: process.env.VUE_APP_API_BASE || '/api',
  timeout: 15000
});

service.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

service.interceptors.response.use(
  response => response.data,
  error => Promise.reject(error)
);

export default service;
