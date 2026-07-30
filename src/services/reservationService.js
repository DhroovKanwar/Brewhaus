import { apiClient, USE_MOCK, mockDelay } from '../api/client';

export const reservationService = {
  create: (payload) => {
    if (USE_MOCK) {
      return mockDelay(
        {
          success: true,
          message: `Table reserved for ${payload.guests} on ${payload.date} at ${payload.time}. A confirmation email is on its way.`,
          confirmationId: `RSV-${Date.now().toString().slice(-6)}`,
        },
        800
      );
    }
    return apiClient.post('/reservations', payload).then((res) => res.data);
  },
};
