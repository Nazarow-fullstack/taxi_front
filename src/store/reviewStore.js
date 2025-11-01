import { create } from 'zustand';
import api from '@/lib/api';

const useReviewStore = create((set, get) => ({
  reviews: [], isLoading: false, error: null,

  fetchReviews: async (tripId) => {
    if (!tripId) return;
    set({ isLoading: true, error: null });
    try {
      const data = await api(`/reviews/reviews/?trip_id=${tripId}`);
      set({ reviews: data.results, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  createReview: async (reviewData) => {
    try {
      await api('/reviews/reviews/', {
        method: 'POST',
        body: JSON.stringify(reviewData),
      });
      get().fetchReviews(reviewData.trip_id);
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },
}));

export default useReviewStore;