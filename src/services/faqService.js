import { apiClient, USE_MOCK, mockDelay } from '../api/client';
import { faqs } from '../data/faq';

export const faqService = {
  getAll: () => {
    if (USE_MOCK) return mockDelay([...faqs]);
    return apiClient.get('/faq').then((res) => res.data);
  },
};
