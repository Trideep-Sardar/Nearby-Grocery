/**
 * authStore.ts
 * Manages authentication state for both customers and shop owners.
 * TODO (Backend): Replace mock login with Firebase Auth / Supabase Auth calls.
 */
import { create } from 'zustand';
import { User } from '../types';
import { mockUsers, TEST_CUSTOMER, TEST_OWNER } from '../data';

interface AuthState {
  currentUser: User | null;
  isLoading: boolean;
  error: string | null;
  // Actions
  loginAsCustomer: (phone: string, pin: string) => boolean;
  loginAsOwner: (phone: string, pin: string) => boolean;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()((set) => ({
  currentUser: null,
  isLoading: false,
  error: null,

  loginAsCustomer: (phone: string, pin: string): boolean => {
    // TODO (Backend): Replace with real Firebase/Supabase auth call
    if (phone === TEST_CUSTOMER.phone && pin === TEST_CUSTOMER.pin) {
      const user = mockUsers.find((u) => u.phone === phone && u.role === 'customer');
      if (user) {
        set({ currentUser: user, error: null });
        return true;
      }
    }
    set({ error: 'Invalid phone number or PIN. Try 9876543210 / 1234' });
    return false;
  },

  loginAsOwner: (phone: string, pin: string): boolean => {
    // TODO (Backend): Replace with real Firebase/Supabase auth call
    if (phone === TEST_OWNER.phone && pin === TEST_OWNER.pin) {
      const user = mockUsers.find((u) => u.phone === phone && u.role === 'owner');
      if (user) {
        set({ currentUser: user, error: null });
        return true;
      }
    }
    set({ error: 'Invalid phone number or PIN. Try 9812345678 / 5678' });
    return false;
  },

  logout: () => {
    // TODO (Backend): Call Firebase signOut() or Supabase logout
    set({ currentUser: null, error: null });
  },

  clearError: () => set({ error: null }),
}));
