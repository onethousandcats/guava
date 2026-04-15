import type {
  Album,
  AlbumSummary,
  Artist,
  ArtistInfo,
  ArtistIndex,
  SearchResult,
  ServerProfile,
  SubsonicResponse
} from "@shared/types";
import { md5 } from "@/utils/md5";

interface RequestOptions {
  signal?: AbortSignal;
}

class SubsonicClient {
  private profile: ServerProfile | null = null;

  setProfile(profile: ServerProfile | null) {
    this.profile = profile;
  }

  async ping(profile = this.requireProfile()) {
    return this.request("/rest/ping.view", {}, profile);
  }

  async getArtists(signal?: AbortSignal) {
    const response = await this.request<{ artists: { index: ArtistIndex[] } }>(
      "/rest/getArtists.view",
      {},
      this.requireProfile(),
      { signal }
    );

    return response.artists.index;
  }

  async getArtist(artistId: string, signal?: AbortSignal) {
    const response = await this.request<{ artist: Artist }>(
      "/rest/getArtist.view",
      { id: artistId },
      this.requireProfile(),
      { signal }
    );

    return response.artist;
  }

  async getArtistInfo(artistId: string, signal?: AbortSignal) {
    const response = await this.request<{ artistInfo2: ArtistInfo }>(
      "/rest/getArtistInfo2.view",
      { id: artistId, count: 50, includeNotPresent: "true" },
      this.requireProfile(),
      { signal }
    );

    return response.artistInfo2;
  }

  async getAlbum(albumId: string, signal?: AbortSignal) {
    const response = await this.request<{ album: Album }>(
      "/rest/getAlbum.view",
      { id: albumId },
      this.requireProfile(),
      { signal }
    );

    return response.album;
  }

  async getAlbumList(signal?: AbortSignal) {
    const response = await this.request<{ albumList2: { album: AlbumSummary[] } }>(
      "/rest/getAlbumList2.view",
      { type: "alphabeticalByName", size: 100 },
      this.requireProfile(),
      { signal }
    );

    return response.albumList2.album;
  }

  async getTopSongs(artist: string, signal?: AbortSignal) {
    const response = await this.request<{ topSongs: { song: Album["song"] } }>(
      "/rest/getTopSongs.view",
      { artist, count: 50 },
      this.requireProfile(),
      { signal }
    );

    return response.topSongs.song ?? [];
  }

  async search3(query: string, signal?: AbortSignal) {
    const response = await this.request<{ searchResult3: SearchResult }>(
      "/rest/search3.view",
      {
        query,
        artistCount: 12,
        albumCount: 12,
        songCount: 20
      },
      this.requireProfile(),
      { signal }
    );

    return response.searchResult3;
  }

  streamUrl(trackId: string) {
    const profile = this.requireProfile();
    const url = new URL("/rest/stream.view", profile.serverUrl);
    const auth = this.authParams(profile);

    Object.entries({ ...auth, id: trackId }).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });

    return url.toString();
  }

  coverArtUrl(coverArtId?: string, size = 480) {
    if (!coverArtId || !this.profile) {
      return "";
    }

    const url = new URL("/rest/getCoverArt.view", this.profile.serverUrl);
    const auth = this.authParams(this.profile);

    Object.entries({ ...auth, id: coverArtId, size: String(size) }).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });

    return url.toString();
  }

  private requireProfile() {
    if (!this.profile) {
      throw new Error("No server profile configured.");
    }

    return this.profile;
  }

  private authParams(profile: ServerProfile) {
    const salt = Math.random().toString(36).slice(2, 10);
    const token = md5(`${profile.password}${salt}`);

    return {
      u: profile.username,
      t: token,
      s: salt,
      v: "1.16.1",
      c: "guava",
      f: "json"
    };
  }

  private async request<T>(
    path: string,
    params: Record<string, string | number>,
    profile: ServerProfile,
    options?: RequestOptions
  ): Promise<T> {
    const url = new URL(path, profile.serverUrl);
    const auth = this.authParams(profile);

    Object.entries({
      ...auth,
      ...Object.fromEntries(Object.entries(params).map(([key, value]) => [key, String(value)]))
    }).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });

    const response = await fetch(url.toString(), {
      method: "GET",
      signal: options?.signal
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}.`);
    }

    const json = (await response.json()) as SubsonicResponse<T>;
    const payload = json["subsonic-response"];

    if (payload.status === "failed") {
      throw new Error(payload.error?.message ?? "Subsonic request failed.");
    }

    return payload;
  }
}

export const subsonicClient = new SubsonicClient();
