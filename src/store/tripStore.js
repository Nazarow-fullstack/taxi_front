import { create } from 'zustand';
import api from '@/lib/api';

const useTripStore = create((set, get) => ({
  trips: [],
  isLoading: true,
  error: null,

  fetchTrips: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await api('/trips/Trips/');
      set({ trips: data.results, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },


  decrementTripSeats: (tripId, seatsToDecrement) => {
    set((state) => ({
      trips: state.trips.map(trip => 
        trip.id === tripId 
          ? { ...trip, seats: trip.seats - seatsToDecrement } 
          : trip
      ),
    }));
  },

  createTrip: async (tripData) => {
    try {
      await api('/trips/Trips/', { method: 'POST', body: JSON.stringify(tripData) });
      get().fetchTrips();
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  updateTrip: async (id, tripData) => {
    try {
      await api(`/trips/Trips/${id}/`, { method: 'PUT', body: JSON.stringify(tripData) });
      get().fetchTrips();
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  deleteTrip: async (id) => {
    try {
      await api(`/trips/Trips/${id}/`, { method: 'DELETE' });
      set((state) => ({ trips: state.trips.filter((t) => t.id !== id) }));
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },
}));

export default useTripStore;