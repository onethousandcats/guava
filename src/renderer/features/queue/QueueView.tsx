import { playerService } from "@/services/player/playerService";
import { useQueueStore } from "@/store/queueStore";
import { formatDuration } from "@/utils/format";

export function QueueView() {
  const tracks = useQueueStore((state) => state.tracks);
  const currentIndex = useQueueStore((state) => state.currentIndex);
  const removeTrack = useQueueStore((state) => state.removeTrack);
  const moveTrack = useQueueStore((state) => state.moveTrack);
  const clear = useQueueStore((state) => state.clear);

  return (
    <section>
      <header className="mb-8 flex items-end justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-[0.28em] text-guava-accent">Playback</div>
          <h2 className="mt-3 text-4xl font-semibold">Queue</h2>
          <p className="mt-2 text-sm text-guava-textMuted">Remove tracks or nudge them up and down. Reordering is intentionally lightweight.</p>
        </div>
        <button
          onClick={clear}
          className="rounded-2xl border border-guava-border px-4 py-3 text-sm text-guava-textMuted transition hover:text-guava-text"
        >
          Clear queue
        </button>
      </header>

      <div className="space-y-3">
        {tracks.map((track, index) => (
          <div
            key={`${track.id}-${index}`}
            className={`grid grid-cols-[minmax(0,1fr)_120px_220px] items-center gap-4 rounded-2xl border px-4 py-4 ${
              index === currentIndex
                ? "border-guava-accent bg-guava-accentMuted/30"
                : "border-guava-border bg-guava-panel/80"
            }`}
          >
            <button onClick={() => void playerService.playTrack(index)} className="min-w-0 text-left">
              <div className="truncate font-medium">{track.title}</div>
              <div className="mt-1 truncate text-sm text-guava-textMuted">
                {track.artist ?? "Unknown artist"} • {track.album ?? "Unknown album"}
              </div>
            </button>
            <div className="text-sm text-guava-textMuted">{formatDuration(track.duration)}</div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => moveTrack(index, Math.max(0, index - 1))}
                className="rounded-xl border border-guava-border px-3 py-2 text-xs uppercase tracking-[0.2em] text-guava-textMuted transition hover:text-guava-text"
              >
                Up
              </button>
              <button
                onClick={() => moveTrack(index, Math.min(tracks.length - 1, index + 1))}
                className="rounded-xl border border-guava-border px-3 py-2 text-xs uppercase tracking-[0.2em] text-guava-textMuted transition hover:text-guava-text"
              >
                Down
              </button>
              <button
                onClick={() => removeTrack(track.id)}
                className="rounded-xl border border-guava-border px-3 py-2 text-xs uppercase tracking-[0.2em] text-guava-textMuted transition hover:text-guava-text"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        {tracks.length === 0 ? (
          <div className="rounded-[28px] border border-dashed border-guava-border bg-guava-panel/70 p-8 text-sm text-guava-textMuted">
            Queue is empty. Start from an album or search result to add something here.
          </div>
        ) : null}
      </div>
    </section>
  );
}
