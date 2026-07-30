import { apiClient, USE_MOCK, mockDelay } from '../api/client';
import { galleryImages } from '../data/gallery';

export const galleryService = {
  getAll: () => {
    if (USE_MOCK) return mockDelay([...galleryImages]);
    return apiClient.get('/gallery').then((res) => res.data);
  },
};
