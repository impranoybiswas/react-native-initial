import { create } from "zustand";
import { storage } from "@/lib/storage";
import type { Theme } from "@/types";

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  loadTheme: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: "light",

  setTheme: async (theme) => {
    set({ theme });
    await storage.set("theme", theme);
  },

  toggleTheme: () => {
    const next: Theme = get().theme === "light" ? "dark" : "light";
    get().setTheme(next);
  },

  loadTheme: async () => {
    const saved = await storage.get<Theme>("theme");
    if (saved) set({ theme: saved });
  },
}));
