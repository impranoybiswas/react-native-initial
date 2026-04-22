import { create } from "zustand";
import { storage } from "@/lib/storage";
import type { User } from "@/types";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  loadAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: async (user, token) => {
    set({ user, token, isAuthenticated: true });
    await storage.set("auth", { user, token });
  },

  logout: async () => {
    set({ user: null, token: null, isAuthenticated: false });
    await storage.remove("auth");
  },

  loadAuth: async () => {
    const saved = await storage.get<{ user: User; token: string }>("auth");
    if (saved) {
      set({ user: saved.user, token: saved.token, isAuthenticated: true });
    }
    set({ isLoading: false });
  },
}));
