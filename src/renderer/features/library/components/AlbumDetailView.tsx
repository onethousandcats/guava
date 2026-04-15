import { useQuery } from "@tanstack/react-query";
import type { Track } from "@shared/types";
import { playerService } from "@/services/player/playerService";
import { subsonicClient } from "@/services/subsonic/subsonicClient";
import { useNavigationStore } from "@/store/navigationStore";
import { useQueueStore } from "@/store/queueStore";
import { formatDuration } from "@/utils/format";

interface AlbumDetailViewProps {
  albumId: string | null;
}

export function AlbumDetailView({ albumId }: AlbumDetailViewProps) {
  const closeAlbum = useNavigationStore((state) => state.closeAlbum);
  const addTrack = useQueueStore((state) => state.addTrack);
  const addMany = useQueueStore((state) => state.addMany);
  const playNext = useQueueStore((state) => state.playNext);

  const albumQuery = useQuery({
    queryKey: ["album", albumId],
    queryFn: ({ signal }) => subsonicClient.getAlbum(albumId!, signal),
    enabled: Boolean(albumId)
  });

  if (!albumId) {
    return (
      <div className="rounded-[4px] bg-guava-panel/70 p-8 text-sm text-guava-textMuted">
        Pick an album to view tracks, queue them, or start playback.
      </div>
    );
  }

  if (albumQuery.isLoading) {
    return (
      <div className="rounded-[4px] bg-guava-panel/70 p-8 text-sm text-guava-textMuted">
        Loading album...
      </div>
    );
  }

  const album = albumQuery.data;

  const playAlbum = async () => {
    if (!album?.song?.length) {
      return;
    }
    addMany(album.song, 0);
    await playerService.playTrack(0);
  };

  const playTrack = async (track: Track) => {
    const queueTrack = addTrack(track);
    const index = useQueueStore.getState().tracks.findIndex((item) => item.id === queueTrack.id);
    await playerService.playTrack(index);
  };

  return (
    <div className="rounded-[4px] bg-guava-panel/90 p-8">
      <button
        onClick={closeAlbum}
        className="mb-6 rounded-[4px] bg-white/55 px-4 py-2 text-sm text-guava-textMuted transition hover:bg-white/80 hover:text-guava-text"
      >
        Back to albums
      </button>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.28em] text-guava-accent">Album</div>
          <h3 className="mt-3 text-3xl font-semibold">{album?.title ?? album?.name}</h3>
          <p className="mt-2 text-sm text-guava-textMuted">
            {album?.artist ?? "Unknown artist"} {album?.year ? `• ${album.year}` : ""}
          </p>
        </div>
        <button
          onClick={() => void playAlbum()}
          className="rounded-[4px] bg-guava-accent px-4 py-3 text-sm font-semibold text-guava-text transition hover:brightness-110"
        >
          Play album
        </button>
      </div>

      <div className="mt-8 overflow-hidden rounded-[4px] bg-white/55">
        <div className="grid grid-cols-[56px_minmax(0,1fr)_120px_180px] bg-white/65 px-4 py-3 text-xs uppercase tracking-[0.24em] text-guava-textMuted">
          <div>#</div>
          <div>Track</div>
          <div>Length</div>
          <div>Queue</div>
        </div>
        {album?.song?.map((track, index) => (
          <div
            key={track.id}
            className="grid grid-cols-[56px_minmax(0,1fr)_120px_180px] items-center gap-2 px-4 py-4 odd:bg-white/35"
          >
            <div className="text-sm text-guava-textMuted">{track.track ?? index + 1}</div>
            <button onClick={() => void playTrack(track)} className="truncate text-left text-sm font-medium hover:text-guava-accent">
              {track.title}
            </button>
            <div className="text-sm text-guava-textMuted">{formatDuration(track.duration)}</div>
            <div className="flex gap-2">
              <button
                onClick={() => void playTrack(track)}
                className="rounded-[4px] bg-white/70 px-3 py-2 text-xs uppercase tracking-[0.2em] text-guava-textMuted transition hover:bg-white hover:text-guava-text"
              >
                Play
              </button>
              <button
                onClick={() => playNext(track)}
                className="rounded-[4px] bg-white/70 px-3 py-2 text-xs uppercase tracking-[0.2em] text-guava-textMuted transition hover:bg-white hover:text-guava-text"
              >
                Next
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
