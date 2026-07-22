import axios from 'axios';

const API_BASE_URL = '/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Helper for local mock responses if backend is unreachable
export const handleApiError = (error: any, fallbackData: any) => {
  console.warn('API call failed or offline mode triggered:', error?.message || error);
  return fallbackData;
};
