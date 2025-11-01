import { create } from 'zustand';
import api from '@/lib/api';

const useProfileStore = create((set) => ({
  profile: null, isLoading: true, error: null,

  fetchProfile: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await api('/authentifications/profile/'); 
      set({ profile: data, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  updateProfile: async (profileId, profileData) => {
    try {
      const updatedProfile = await api(`/authentifications/profile/edit/${profileId}/`, { 
        method: 'PUT',
        body: JSON.stringify(profileData),
      });
      set({ profile: updatedProfile });
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },
}));

export default useProfileStore;