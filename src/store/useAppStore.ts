import { create } from "zustand";
import type { AppState } from "../types";

export const useAppStore = create<AppState>((set) => ({
  theme: "light", // Default white theme
  mobileMenuOpen: false,
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "light" ? "dark" : "light",
    })),
  setTheme: (theme) => set({ theme }),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  toggleMobileMenu: () => set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
}));
