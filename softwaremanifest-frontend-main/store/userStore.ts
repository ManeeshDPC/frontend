import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type UserProfile = {
  id: number;
  email: string;
  name: string;
  profile_picture?: string;
  full_name?: string;
  company_name?: string;
  location?: string;
  job_title?: string;
};

type UserStore = {
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  clearUser: () => void;
};

const useUserStore = create<UserStore>()(
  persist(
    (set): UserStore => ({
      user: null,
      setUser: (user) => set({ user }),
      updateProfile: (profile) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...profile } : null,
        })),
      clearUser: () => set({ user: null }),
    }),
    {
      name: 'user-storage', // key name in localStorage
    }
  )
);

export default useUserStore;
