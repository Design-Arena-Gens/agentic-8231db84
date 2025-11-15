import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'patient' | 'doctor' | 'lab' | 'hospital' | 'admin';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  profileComplete: boolean;
  avatar?: string;
  city?: string;
  age?: number;
  specialization?: string; // for doctor
  hospitalName?: string; // for doctor/hospital
  labName?: string; // for lab
  accreditation?: string[]; // for lab
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  selectedRole: UserRole | null;
  setRole: (role: UserRole) => void;
  login: (user: User) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      selectedRole: null,
      setRole: (role) => set({ selectedRole: role }),
      login: (user) => set({ user, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false, selectedRole: null }),
      updateProfile: (data) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...data } : null,
        })),
    }),
    {
      name: 'avicure-auth',
      skipHydration: true,
    }
  )
);
