import { create } from "zustand";

export type ThemeMode = "light" | "dark";

interface AppState {
  theme: ThemeMode;
  mobileMenuOpen: boolean;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
}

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
