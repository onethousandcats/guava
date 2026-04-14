import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { QueueTrack, Track } from "@shared/types";
import { subsonicClient } from "@/services/subsonic/subsonicClient";

interface QueueState {
  tracks: QueueTrack[];
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
  currentTrack: () => QueueTrack | null;
  addTrack: (track: Track) => QueueTrack;
  addMany: (tracks: Track[], startIndex?: number) => QueueTrack[];
  playNext: (track: Track) => void;
  removeTrack: (trackId: string) => void;
  moveTrack: (from: number, to: number) => void;
  nextIndex: () => number | null;
  previousIndex: () => number | null;
  clear: () => void;
}

function toQueueTrack(track: Track): QueueTrack {
  return {
    ...track,
    streamUrl: subsonicClient.streamUrl(track.id)
  };
}

export const useQueueStore = create<QueueState>()(
  persist(
    (set, get) => ({
      tracks: [],
      currentIndex: -1,
      setCurrentIndex: (currentIndex) => set({ currentIndex }),
      currentTrack: () => {
        const { tracks, currentIndex } = get();
        return tracks[currentIndex] ?? null;
      },
      addTrack: (track) => {
        const queueTrack = toQueueTrack(track);
        set((state) => ({ tracks: [...state.tracks, queueTrack] }));
        if (get().currentIndex === -1) {
          set({ currentIndex: 0 });
        }
        return queueTrack;
      },
      addMany: (tracks, startIndex = 0) => {
        const queueTracks = tracks.map(toQueueTrack);
        set({ tracks: queueTracks, currentIndex: startIndex });
        return queueTracks;
      },
      playNext: (track) =>
        set((state) => {
          const queueTrack = toQueueTrack(track);
          const insertAt = Math.max(state.currentIndex + 1, 0);
          const nextTracks = [...state.tracks];
          nextTracks.splice(insertAt, 0, queueTrack);
          return { tracks: nextTracks };
        }),
      removeTrack: (trackId) =>
        set((state) => {
          const nextTracks = state.tracks.filter((track) => track.id !== trackId);
          const nextIndex = Math.min(state.currentIndex, nextTracks.length - 1);
          return { tracks: nextTracks, currentIndex: nextTracks.length ? nextIndex : -1 };
        }),
      moveTrack: (from, to) =>
        set((state) => {
          if (from === to || from < 0 || to < 0 || from >= state.tracks.length || to >= state.tracks.length) {
            return state;
          }
          const nextTracks = [...state.tracks];
          const [moved] = nextTracks.splice(from, 1);
          nextTracks.splice(to, 0, moved);
          let currentIndex = state.currentIndex;
          if (currentIndex === from) {
            currentIndex = to;
          } else if (from < currentIndex && to >= currentIndex) {
            currentIndex -= 1;
          } else if (from > currentIndex && to <= currentIndex) {
            currentIndex += 1;
          }
          return { tracks: nextTracks, currentIndex };
        }),
      nextIndex: () => {
        const { currentIndex, tracks } = get();
        return currentIndex + 1 < tracks.length ? currentIndex + 1 : null;
      },
      previousIndex: () => {
        const { currentIndex } = get();
        return currentIndex - 1 >= 0 ? currentIndex - 1 : null;
      },
      clear: () => set({ tracks: [], currentIndex: -1 })
    }),
    {
      name: "guava-queue",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ tracks: state.tracks, currentIndex: state.currentIndex })
    }
  )
);
