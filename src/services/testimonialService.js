import { apiClient, USE_MOCK, mockDelay } from '../api/client';
import { testimonials } from '../data/testimonials';

export const testimonialService = {
  getAll: () => {
    if (USE_MOCK) return mockDelay([...testimonials]);
    return apiClient.get('/testimonials').then((res) => res.data);
  },
};
