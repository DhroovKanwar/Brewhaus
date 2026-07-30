import { apiClient, USE_MOCK, mockDelay } from '../api/client';
import { categories } from '../data/categories';

export const categoryService = {
  getAll: () => {
    if (USE_MOCK) return mockDelay([...categories]);
    return apiClient.get('/categories').then((res) => res.data);
  },
};
