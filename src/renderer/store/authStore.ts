import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ServerProfile } from "@shared/types";

interface AuthState {
  profile: ServerProfile | null;
  saveProfile: (profile: ServerProfile) => void;
  clearProfile: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      profile: null,
      saveProfile: (profile) => set({ profile }),
      clearProfile: () => set({ profile: null })
    }),
    {
      name: "guava-auth",
      storage: createJSONStorage(() => localStorage)
    }
  )
);
