import { apiClient, USE_MOCK, mockDelay } from '../api/client';
import { menuItems, getFeaturedItems, getItemBySlug, getItemsByCategory } from '../data/menu';

/**
 * menuService
 * Every method returns a Promise. Today it resolves demo data.
 * Once the Laravel API exists, replace each mock branch with the
 * matching apiClient call — the return shape stays identical, so no
 * component needs to change.
 */
export const menuService = {
  getAll: () => {
    if (USE_MOCK) return mockDelay([...menuItems]);
    return apiClient.get('/menu').then((res) => res.data);
  },

  getByCategory: (categorySlug) => {
    if (USE_MOCK) return mockDelay(getItemsByCategory(categorySlug));
    return apiClient.get('/menu', { params: { category: categorySlug } }).then((res) => res.data);
  },

  getFeatured: () => {
    if (USE_MOCK) return mockDelay(getFeaturedItems());
    return apiClient.get('/menu', { params: { featured: true } }).then((res) => res.data);
  },

  getBySlug: (slug) => {
    if (USE_MOCK) return mockDelay(getItemBySlug(slug));
    return apiClient.get(`/menu/${slug}`).then((res) => res.data);
  },

  search: (query) => {
    if (USE_MOCK) {
      const q = query.trim().toLowerCase();
      const results = q
        ? menuItems.filter(
            (item) =>
              item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
          )
        : [...menuItems];
      return mockDelay(results, 350);
    }
    return apiClient.get('/menu/search', { params: { q: query } }).then((res) => res.data);
  },
};
