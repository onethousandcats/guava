import { playerService } from "@/services/player/playerService";
import { subsonicClient } from "@/services/subsonic/subsonicClient";
import { usePlayerStore } from "@/store/playerStore";
import { useQueueStore } from "@/store/queueStore";
import { formatDuration } from "@/utils/format";

export function NowPlayingBar() {
  const currentTrack = usePlayerStore((state) => state.currentTrack);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const currentTime = usePlayerStore((state) => state.currentTime);
  const duration = usePlayerStore((state) => state.duration);
  const volume = usePlayerStore((state) => state.volume);
  const setVolume = usePlayerStore((state) => state.setVolume);
  const queueLength = useQueueStore((state) => state.tracks.length);

  return (
    <footer className="border-t border-guava-border bg-guava-panel/95 px-6 py-4 backdrop-blur-xl">
      <div className="grid grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_220px] items-center gap-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="h-14 w-14 overflow-hidden rounded-2xl bg-guava-panelAlt">
            {currentTrack?.coverArt ? (
              <img
                src={subsonicClient.coverArtUrl(currentTrack.coverArt, 160)}
                alt={currentTrack.title}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{currentTrack?.title ?? "Nothing playing"}</div>
            <div className="truncate text-xs text-guava-textMuted">
              {currentTrack
                ? `${currentTrack.artist ?? "Unknown artist"} • ${currentTrack.album ?? "Unknown album"}`
                : "Queue up a track to start listening"}
            </div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-center gap-3">
            <button
              onClick={() => void playerService.skipPrevious()}
              className="rounded-full border border-guava-border px-3 py-2 text-xs uppercase tracking-[0.2em] text-guava-textMuted transition hover:text-guava-text"
            >
              Prev
            </button>
            <button
              onClick={() => void playerService.togglePlayback()}
              className="rounded-full bg-guava-accent px-5 py-2 text-sm font-semibold text-guava-text transition hover:brightness-110"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button
              onClick={() => void playerService.skipNext()}
              className="rounded-full border border-guava-border px-3 py-2 text-xs uppercase tracking-[0.2em] text-guava-textMuted transition hover:text-guava-text"
            >
              Next
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs text-guava-textMuted">
            <span>{formatDuration(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={Math.max(duration, 1)}
              value={Math.min(currentTime, Math.max(duration, 1))}
              onChange={(event) => playerService.seek(Number(event.target.value))}
              className="w-full"
            />
            <span>{formatDuration(duration)}</span>
          </div>
        </div>

        <div className="justify-self-end">
          <div className="mb-2 text-right text-xs uppercase tracking-[0.24em] text-guava-textMuted">
            Queue {queueLength}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-guava-textMuted">Vol</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
