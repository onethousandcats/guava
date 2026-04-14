import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { QueueTrack } from "@shared/types";

interface PlayerState {
  currentTrack: QueueTrack | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  setCurrentTrack: (track: QueueTrack | null) => void;
  setPlaying: (isPlaying: boolean) => void;
  setProgress: (currentTime: number, duration: number) => void;
  setVolume: (volume: number) => void;
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set) => ({
      currentTrack: null,
      isPlaying: false,
      currentTime: 0,
      duration: 0,
      volume: 0.72,
      setCurrentTrack: (currentTrack) => set({ currentTrack }),
      setPlaying: (isPlaying) => set({ isPlaying }),
      setProgress: (currentTime, duration) => set({ currentTime, duration }),
      setVolume: (volume) => set({ volume })
    }),
    {
      name: "guava-player",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ volume: state.volume })
    }
  )
);
