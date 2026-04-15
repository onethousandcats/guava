import { create } from "zustand";
import type { LibraryView } from "@shared/types";

interface NavigationState {
  activeView: LibraryView;
  selectedAlbumId: string | null;
  selectedArtistId: string | null;
  searchQuery: string;
  setActiveView: (view: LibraryView) => void;
  openAlbum: (albumId: string) => void;
  closeAlbum: () => void;
  openArtist: (artistId: string) => void;
  closeArtist: () => void;
  setSearchQuery: (query: string) => void;
}

export const useNavigationStore = create<NavigationState>((set) => ({
  activeView: "artists",
  selectedAlbumId: null,
  selectedArtistId: null,
  searchQuery: "",
  setActiveView: (activeView) => set({ activeView }),
  openAlbum: (selectedAlbumId) => set({ activeView: "albums", selectedAlbumId }),
  closeAlbum: () =>
    set((state) => ({
      activeView: state.selectedArtistId ? "artists" : "albums",
      selectedAlbumId: null
    })),
  openArtist: (selectedArtistId) => set({ activeView: "artists", selectedArtistId }),
  closeArtist: () => set({ selectedArtistId: null }),
  setSearchQuery: (searchQuery) => set({ activeView: "search", searchQuery })
}));
