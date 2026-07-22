import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (partialUser: Partial<User>) => void;
}

const savedToken = localStorage.getItem('access_token');
const savedUser = localStorage.getItem('user_data');

let initialUser: User | null = null;
if (savedUser) {
  try {
    initialUser = JSON.parse(savedUser);
  } catch (e) {
    initialUser = null;
  }
}

export const useAuthStore = create<AuthState>((set) => ({
  user: initialUser,
  token: savedToken,
  isAuthenticated: Boolean(savedToken),
  setAuth: (user, token) => {
    localStorage.setItem('access_token', token);
    localStorage.setItem('user_data', JSON.stringify(user));
    set({ user, token, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_data');
    set({ user: null, token: null, isAuthenticated: false });
  },
  updateUser: (partialUser) => {
    set((state) => {
      const updated = state.user ? { ...state.user, ...partialUser } : null;
      if (updated) {
        localStorage.setItem('user_data', JSON.stringify(updated));
      }
      return { user: updated };
    });
  },
}));
