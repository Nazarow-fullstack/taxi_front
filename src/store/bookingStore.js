import { create } from 'zustand';
import api from '@/lib/api';
import useTripStore from './tripStore'; 

const useBookingStore = create((set, get) => ({
  bookings: [],
  isLoading: true,
  error: null,

  fetchBookings: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await api('/bookings/bookings/');
      set({ bookings: data.results, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  createBooking: async (bookingData) => {
    try {
      await api('/bookings/bookings/', {
        method: 'POST',
        body: JSON.stringify(bookingData),
      });

      useTripStore.getState().decrementTripSeats(bookingData.trip_id, bookingData.book_seats);
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteBooking: async (id) => {
    try {
      await api(`/bookings/bookings/${id}/`, { method: 'DELETE' });
      set((state) => ({ bookings: state.bookings.filter((b) => b.id !== id) }));
      get().fetchBookings();
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },
}));

export default useBookingStore;