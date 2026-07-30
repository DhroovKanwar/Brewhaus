import axios from 'axios';

// Central axios instance for the future Laravel backend.
// Every service currently short-circuits with demo data (see src/services),
// but this client is fully wired so switching a service from
// `Promise.resolve(demoData)` to `apiClient.get('/menu')` is a one-line change.

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 10000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Attach a bearer token automatically once auth exists.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalize error shape so services/components don't need to know
// whether an error came from axios, the network, or Laravel validation.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = {
      message: error.response?.data?.message || error.message || 'Something went wrong.',
      status: error.response?.status || 0,
      errors: error.response?.data?.errors || null,
    };
    return Promise.reject(normalized);
  }
);

// Flip VITE_USE_MOCK=false in .env once the Laravel endpoints are live.
export const USE_MOCK = (import.meta.env.VITE_USE_MOCK ?? 'true') !== 'false';

// Small helper used by every mock service to simulate real network latency
// so loading states/skeletons behave the same way they will in production.
export const mockDelay = (data, ms = 500) =>
  new Promise((resolve) => setTimeout(() => resolve(data), ms));
