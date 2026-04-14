import { FormEvent, ReactNode, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { playerService } from "@/services/player/playerService";
import { subsonicClient } from "@/services/subsonic/subsonicClient";
import { useNavigationStore } from "@/store/navigationStore";
import { useQueueStore } from "@/store/queueStore";
import { formatDuration } from "@/utils/format";

export function SearchView() {
  const searchQuery = useNavigationStore((state) => state.searchQuery);
  const setSearchQuery = useNavigationStore((state) => state.setSearchQuery);
  const openAlbum = useNavigationStore((state) => state.openAlbum);
  const openArtist = useNavigationStore((state) => state.openArtist);
  const [draft, setDraft] = useState(searchQuery);
  const addTrack = useQueueStore((state) => state.addTrack);

  const resultsQuery = useQuery({
    queryKey: ["search", searchQuery],
    queryFn: ({ signal }) => subsonicClient.search3(searchQuery, signal),
    enabled: searchQuery.trim().length > 0
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSearchQuery(draft);
  };

  return (
    <section>
      <header className="mb-8">
        <div className="text-xs uppercase tracking-[0.28em] text-guava-accent">Discover</div>
        <h2 className="mt-3 text-4xl font-semibold">Search</h2>
        <p className="mt-2 text-sm text-guava-textMuted">Search artists, albums, and tracks with `search3`.</p>
      </header>

      <form onSubmit={submit} className="mb-8 flex gap-3">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Try an artist, album, or track"
          className="flex-1 rounded-2xl border border-guava-border bg-guava-panel px-4 py-3 text-sm outline-none transition focus:border-guava-accent"
        />
        <button className="rounded-2xl bg-guava-accent px-5 py-3 text-sm font-semibold text-guava-text">Search</button>
      </form>

      {resultsQuery.isLoading ? (
        <div className="rounded-2xl border border-guava-border bg-guava-panel p-4 text-sm text-guava-textMuted">
          Searching...
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-3">
        <SearchCard title="Artists">
          {resultsQuery.data?.artist?.map((artist) => (
            <button
              key={artist.id}
              onClick={() => openArtist(artist.id)}
              className="rounded-2xl border border-guava-border bg-white/70 px-4 py-3 text-left transition hover:border-guava-accent/60"
            >
              <div className="font-medium">{artist.name}</div>
              <div className="mt-1 text-sm text-guava-textMuted">{artist.albumCount ?? 0} albums</div>
            </button>
          ))}
        </SearchCard>

        <SearchCard title="Albums">
          {resultsQuery.data?.album?.map((album) => (
            <button
              key={album.id}
              onClick={() => openAlbum(album.id)}
              className="rounded-2xl border border-guava-border bg-white/70 px-4 py-3 text-left transition hover:border-guava-accent/60"
            >
              <div className="font-medium">{album.title ?? album.name}</div>
              <div className="mt-1 text-sm text-guava-textMuted">{album.artist ?? "Unknown artist"}</div>
            </button>
          ))}
        </SearchCard>

        <SearchCard title="Tracks">
          {resultsQuery.data?.song?.map((track) => (
            <div key={track.id} className="rounded-2xl border border-guava-border bg-white/70 px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-medium">{track.title}</div>
                  <div className="mt-1 text-sm text-guava-textMuted">
                    {track.artist ?? "Unknown artist"} • {track.album ?? "Unknown album"}
                  </div>
                </div>
                <div className="text-xs text-guava-textMuted">{formatDuration(track.duration)}</div>
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={async () => {
                    const queueTrack = addTrack(track);
                    const index = useQueueStore.getState().tracks.findIndex((item) => item.id === queueTrack.id);
                    await playerService.playTrack(index);
                  }}
                  className="rounded-xl border border-guava-border px-3 py-2 text-xs uppercase tracking-[0.2em] text-guava-textMuted transition hover:text-guava-text"
                >
                  Play
                </button>
                <button
                  onClick={() => useQueueStore.getState().playNext(track)}
                  className="rounded-xl border border-guava-border px-3 py-2 text-xs uppercase tracking-[0.2em] text-guava-textMuted transition hover:text-guava-text"
                >
                  Next
                </button>
              </div>
            </div>
          ))}
        </SearchCard>
      </div>
    </section>
  );
}

interface SearchCardProps {
  title: string;
  children: ReactNode;
}

function SearchCard({ title, children }: SearchCardProps) {
  return (
    <div className="rounded-[28px] border border-guava-border bg-guava-panel/90 p-6">
      <div className="mb-4 text-xs uppercase tracking-[0.24em] text-guava-textMuted">{title}</div>
      <div className="space-y-3">{children || <div className="text-sm text-guava-textMuted">No results yet.</div>}</div>
    </div>
  );
}
