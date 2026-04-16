export interface ServerProfile {
  serverUrl: string;
  username: string;
  password: string;
}

export interface SubsonicResponse<T> {
  "subsonic-response": {
    status: "ok" | "failed";
    version: string;
    type?: string;
    serverVersion?: string;
    error?: {
      code: number;
      message: string;
    };
  } & T;
}

export interface ArtistIndexArtist {
  id: string;
  name: string;
  albumCount?: number;
  coverArt?: string;
}

export interface ArtistIndex {
  name: string;
  artist: ArtistIndexArtist[];
}

export interface Artist {
  id: string;
  name: string;
  coverArt?: string;
  albumCount?: number;
  album?: AlbumSummary[];
}

export interface ArtistInfo {
  biography?: string;
  smallImageUrl?: string;
  mediumImageUrl?: string;
  largeImageUrl?: string;
  lastFmUrl?: string;
}

export interface AlbumSummary {
  id: string;
  artist?: string;
  artistId?: string;
  coverArt?: string;
  year?: number;
  songCount?: number;
  duration?: number;
  title: string;
  name?: string;
}

export interface Track {
  id: string;
  title: string;
  album?: string;
  albumId?: string;
  artist?: string;
  artistId?: string;
  coverArt?: string;
  duration?: number;
  track?: number;
  discNumber?: number;
  bitRate?: number;
}

export interface Album extends AlbumSummary {
  song: Track[];
}

export interface SearchResult {
  artist?: ArtistIndexArtist[];
  album?: AlbumSummary[];
  song?: Track[];
}

export interface QueueTrack extends Track {
  streamUrl: string;
}

export type LibraryView = "artists" | "albums" | "search" | "queue" | "settings";

export type AppTheme = "digital-sunset" | "light" | "dark";

declare global {
  interface Window {
    guava?: {
      md5: (value: string) => string;
      windowControls: {
        minimize: () => void;
        toggleMaximize: () => void;
        close: () => void;
        onStateChange: (listener: (state: { isMaximized: boolean }) => void) => () => void;
      };
      platform: string;
      versions: {
        chrome: string;
        electron: string;
        node: string;
      };
    };
  }
}
