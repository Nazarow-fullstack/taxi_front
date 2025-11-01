import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';
import api from '@/lib/api';

const useAuthStore = create(
  persist(
    (set) => ({
      accessToken: null, refreshToken: null, isAuthenticated: false, user: null,

      register: async (userData) => {
        return await api('/authentifications/register/', {
            method: 'POST',
            body: JSON.stringify(userData),
        });
      },

      login: (tokens) => {
        const decodedToken = jwtDecode(tokens.access);
        set({
          accessToken: tokens.access,
          refreshToken: tokens.refresh,
          isAuthenticated: true,
          user: { id: decodedToken.user_id, username: decodedToken.username, role: decodedToken.role },
        });
      },

      logout: () => set({ accessToken: null, refreshToken: null, isAuthenticated: false, user: null }),
    }),
    { name: 'auth-storage', storage: createJSONStorage(() => localStorage) }
  )
);

export default useAuthStore;