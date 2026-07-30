import { apiClient, USE_MOCK, mockDelay } from '../api/client';

export const contactService = {
  sendMessage: (payload) => {
    if (USE_MOCK) {
      return mockDelay({ success: true, message: 'Thanks — we\u2019ll get back to you within one business day.' }, 700);
    }
    return apiClient.post('/contact', payload).then((res) => res.data);
  },

  subscribeNewsletter: (email) => {
    if (USE_MOCK) {
      return mockDelay({ success: true, message: 'You\u2019re on the list! Check your inbox for a confirmation.' }, 500);
    }
    return apiClient.post('/newsletter', { email }).then((res) => res.data);
  },
};
