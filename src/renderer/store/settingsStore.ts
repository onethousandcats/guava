import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { AppTheme } from "@shared/types";

interface SettingsState {
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: "digital-sunset",
      setTheme: (theme) => set({ theme })
    }),
    {
      name: "guava-settings",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ theme: state.theme })
    }
  )
);
