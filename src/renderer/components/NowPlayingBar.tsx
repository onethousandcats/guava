import { playerService } from "@/services/player/playerService";
import { subsonicClient } from "@/services/subsonic/subsonicClient";
import { usePlayerStore } from "@/store/playerStore";
import { formatDuration } from "@/utils/format";

export function NowPlayingBar() {
  const currentTrack = usePlayerStore((state) => state.currentTrack);
  const isPlaying = usePlayerStore((state) => state.isPlaying);
  const currentTime = usePlayerStore((state) => state.currentTime);
  const duration = usePlayerStore((state) => state.duration);
  const volume = usePlayerStore((state) => state.volume);
  const setVolume = usePlayerStore((state) => state.setVolume);

  return (
    <footer className="bg-guava-panel/95 px-6 py-4 backdrop-blur-xl">
      <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1.6fr)_220px] items-center gap-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="h-14 w-14 overflow-hidden rounded-[4px] bg-guava-panelAlt">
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

        <div className="flex items-center gap-4">
          <div className="flex shrink-0 items-center gap-3">
            <button
              onClick={() => void playerService.skipPrevious()}
              aria-label="Previous track"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/55 text-guava-textMuted transition hover:bg-white/80 hover:text-guava-text"
            >
              <SkipPreviousIcon />
            </button>
            <button
              onClick={() => void playerService.togglePlayback()}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-guava-accent text-guava-text transition hover:brightness-110"
            >
              {isPlaying ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button
              onClick={() => void playerService.skipNext()}
              aria-label="Next track"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/55 text-guava-textMuted transition hover:bg-white/80 hover:text-guava-text"
            >
              <SkipNextIcon />
            </button>
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-3 text-xs text-guava-textMuted">
            <span>{formatDuration(currentTime)}</span>
            <input
              type="range"
              min={0}
              max={Math.max(duration, 1)}
              value={Math.min(currentTime, Math.max(duration, 1))}
              onChange={(event) => playerService.seek(Number(event.target.value))}
              className="w-full accent-guava-accent"
            />
            <span>{formatDuration(duration)}</span>
          </div>
        </div>

        <div className="justify-self-end">
          <div className="flex items-center gap-3">
            <span className="text-guava-textMuted">
              <VolumeIcon />
            </span>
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

function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M8 6.5v11l9-5.5-9-5.5Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M7 6h3v12H7zM14 6h3v12h-3z" />
    </svg>
  );
}

function SkipPreviousIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M7 6h2v12H7zM10 12l8 6V6z" />
    </svg>
  );
}

function SkipNextIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M15 6h2v12h-2zM6 18l8-6-8-6z" />
    </svg>
  );
}

function VolumeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
      <path d="M14 5.5 9.9 9H6v6h3.9l4.1 3.5V5.5Zm2.8 2.2-1.1 1.1a4.5 4.5 0 0 1 0 6.4l1.1 1.1a6 6 0 0 0 0-8.6Zm2.5-2.5-1.1 1.1a8 8 0 0 1 0 11.4l1.1 1.1a9.5 9.5 0 0 0 0-13.6Z" />
    </svg>
  );
}
