import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { playerService } from "@/services/player/playerService";
import { subsonicClient } from "@/services/subsonic/subsonicClient";
import { useNavigationStore } from "@/store/navigationStore";
import { useQueueStore } from "@/store/queueStore";

export function ArtistDetailPanel() {
  const selectedArtistId = useNavigationStore((state) => state.selectedArtistId);
  const closeArtist = useNavigationStore((state) => state.closeArtist);
  const openAlbum = useNavigationStore((state) => state.openAlbum);

  const artistQuery = useQuery({
    queryKey: ["artist", selectedArtistId],
    queryFn: ({ signal }) => subsonicClient.getArtist(selectedArtistId!, signal),
    enabled: Boolean(selectedArtistId)
  });
  const artistInfoQuery = useQuery({
    queryKey: ["artist-info", selectedArtistId],
    queryFn: ({ signal }) => subsonicClient.getArtistInfo(selectedArtistId!, signal),
    enabled: Boolean(selectedArtistId)
  });
  const topSongsQuery = useQuery({
    queryKey: ["artist-top-songs", artistQuery.data?.name],
    queryFn: ({ signal }) => subsonicClient.getTopSongs(artistQuery.data!.name, signal),
    enabled: Boolean(artistQuery.data?.name)
  });
  const albumTracksQuery = useQuery({
    queryKey: ["artist-album-tracks", selectedArtistId, artistQuery.data?.album?.map((album) => album.id)?.join(",")],
    queryFn: async ({ signal }) => {
      const albums = artistQuery.data?.album ?? [];
      const details = await Promise.all(albums.map((album) => subsonicClient.getAlbum(album.id, signal)));
      return details.flatMap((album) => album.song ?? []);
    },
    enabled: Boolean(artistQuery.data?.album?.length)
  });

  if (!selectedArtistId) {
    return (
      <div className="rounded-[4px] bg-guava-panel/70 p-8 text-sm text-guava-textMuted">
        Select an artist to inspect albums and jump into playback.
      </div>
    );
  }

  if (artistQuery.isLoading) {
    return (
      <div className="rounded-[4px] bg-guava-panel/70 p-8 text-sm text-guava-textMuted">
        Loading artist...
      </div>
    );
  }

  if (artistQuery.isError || !artistQuery.data) {
    return (
      <div className="space-y-6">
        <button
          onClick={closeArtist}
          className="rounded-[4px] bg-white/55 px-4 py-2 text-sm text-guava-textMuted transition hover:bg-white/80 hover:text-guava-text"
        >
          Back to artists
        </button>
        <div className="rounded-[4px] bg-guava-panel/70 p-8 text-sm text-guava-textMuted">
          Could not load this artist right now.
        </div>
      </div>
    );
  }

  const artist = artistQuery.data;
  const biography = artistInfoQuery.data?.biography?.trim();
  const topSongs = topSongsQuery.data ?? [];
  const allArtistSongs = albumTracksQuery.data ?? [];
  const heroImage = artistInfoQuery.data?.largeImageUrl || artistInfoQuery.data?.mediumImageUrl;
  const artistBlurb = biography || buildArtistBlurb(artist?.name, artist?.albumCount ?? 0, allArtistSongs.length);

  const featuredTracks = useMemo(() => {
    const source = topSongs.length ? topSongs : allArtistSongs;
    return source.slice(0, 5);
  }, [allArtistSongs, topSongs]);

  const playTracks = async (tracks: typeof topSongs) => {
    if (!tracks.length) {
      return;
    }

    useQueueStore.getState().addMany(tracks, 0);
    await playerService.playTrack(0);
  };

  const shuffleTracks = async () => {
    if (!allArtistSongs.length) {
      return;
    }

    const shuffled = [...allArtistSongs].sort(() => Math.random() - 0.5);
    await playTracks(shuffled);
  };

  const startRadio = async () => {
    const source = topSongs.length ? topSongs : allArtistSongs;
    if (!source.length) {
      return;
    }

    const radioSeed = [...source].sort(() => Math.random() - 0.5);
    await playTracks(radioSeed);
  };

  return (
    <div className="space-y-8">
      <button
        onClick={closeArtist}
        className="rounded-[4px] bg-white/55 px-4 py-2 text-sm text-guava-textMuted transition hover:bg-white/80 hover:text-guava-text"
      >
        Back to artists
      </button>

      <div className="grid gap-6 rounded-[4px] bg-guava-panel/90 p-8 lg:grid-cols-[240px_minmax(0,1fr)]">
        <div className="aspect-square overflow-hidden rounded-[4px] bg-guava-panelAlt">
          {artist?.coverArt ? (
            <img
              src={subsonicClient.coverArtUrl(artist.coverArt, 640)}
              alt={artist.name}
              className="h-full w-full object-cover"
            />
          ) : heroImage ? (
            <img src={heroImage} alt={artist?.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full items-center justify-center text-6xl font-semibold text-guava-textMuted/60">
              {artist?.name?.slice(0, 1)}
            </div>
          )}
        </div>

        <div className="min-w-0">
          <h3 className="text-4xl font-semibold">{artist?.name}</h3>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-guava-textMuted">{artistBlurb}</p>
          <div className="mt-4 text-sm text-guava-textMuted">
            {artist?.album?.length ?? 0} albums {allArtistSongs.length ? `• ${allArtistSongs.length} songs` : ""}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => void playTracks(topSongs.length ? topSongs : allArtistSongs)}
              className="rounded-[4px] bg-white/60 px-4 py-2 text-sm font-medium text-guava-text transition hover:bg-white"
            >
              TOP SONGS
            </button>
            <button
              onClick={() => void shuffleTracks()}
              className="rounded-[4px] bg-white/60 px-4 py-2 text-sm font-medium text-guava-text transition hover:bg-white"
            >
              SHUFFLE
            </button>
            <button
              onClick={() => void startRadio()}
              className="rounded-[4px] bg-white/60 px-4 py-2 text-sm font-medium text-guava-text transition hover:bg-white"
            >
              RADIO
            </button>
          </div>

          {featuredTracks.length ? (
            <div className="mt-8">
              <div className="mb-3 text-xs uppercase tracking-[0.24em] text-guava-textMuted">Top Songs</div>
              <div className="grid gap-2">
                {featuredTracks.map((track, index) => (
                  <button
                    key={`${track.id}-${index}`}
                    onClick={async () => {
                      const queueTracks = topSongs.length ? topSongs : featuredTracks;
                      useQueueStore.getState().addMany(queueTracks, index);
                      await playerService.playTrack(index);
                    }}
                    className="flex items-center justify-between rounded-[4px] bg-white/60 px-4 py-3 text-left transition hover:bg-white"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-medium">{track.title}</div>
                      <div className="mt-1 truncate text-sm text-guava-textMuted">{track.album ?? artist?.name}</div>
                    </div>
                    <div className="text-xs uppercase tracking-[0.2em] text-guava-textMuted">Play</div>
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div>
        <div className="mb-4 text-2xl font-semibold">Albums</div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {artist?.album?.map((album) => (
            <button
              key={album.id}
              onClick={() => openAlbum(album.id)}
              className="rounded-[4px] bg-guava-panel/85 p-5 text-left transition hover:-translate-y-0.5 hover:bg-guava-panelAlt"
            >
              <div className="aspect-[1.15] overflow-hidden rounded-[4px] bg-guava-panelAlt">
                {album.coverArt ? (
                  <img
                    src={subsonicClient.coverArtUrl(album.coverArt, 520)}
                    alt={album.title ?? album.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-3xl font-semibold text-guava-textMuted/60">
                    {(album.title ?? album.name)?.slice(0, 1)}
                  </div>
                )}
              </div>
              <div className="mt-4 font-semibold">{album.title ?? album.name}</div>
              <div className="mt-1 text-sm text-guava-textMuted">
                {album.year ?? "Unknown year"} {album.songCount ? `• ${album.songCount} songs` : ""}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function buildArtistBlurb(name?: string, albumCount = 0, songCount = 0) {
  if (!name) {
    return "Artist details unavailable.";
  }

  return `${name} is part of your collection with ${albumCount} album${albumCount === 1 ? "" : "s"}${songCount ? ` and ${songCount} track${songCount === 1 ? "" : "s"}` : ""}. Open an album, start top songs, or jump into a shuffled artist mix from here.`;
}
