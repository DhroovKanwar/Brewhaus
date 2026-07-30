import { apiClient, USE_MOCK, mockDelay } from '../api/client';
import { blogPosts, getPostBySlug } from '../data/blog';

export const blogService = {
  getAll: () => {
    if (USE_MOCK) return mockDelay([...blogPosts]);
    return apiClient.get('/blog').then((res) => res.data);
  },

  getBySlug: (slug) => {
    if (USE_MOCK) return mockDelay(getPostBySlug(slug));
    return apiClient.get(`/blog/${slug}`).then((res) => res.data);
  },
};
