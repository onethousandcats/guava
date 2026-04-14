import { useQuery } from "@tanstack/react-query";
import { subsonicClient } from "@/services/subsonic/subsonicClient";
import { useNavigationStore } from "@/store/navigationStore";
import { ArtistDetailPanel } from "./components/ArtistDetailPanel";

export function ArtistsView() {
  const selectedArtistId = useNavigationStore((state) => state.selectedArtistId);
  const openArtist = useNavigationStore((state) => state.openArtist);

  const artistsQuery = useQuery({
    queryKey: ["artists"],
    queryFn: ({ signal }) => subsonicClient.getArtists(signal),
    select: (indexes) => indexes.flatMap((index) => index.artist)
  });

  return (
    <section>
      <header className="mb-8 flex items-end justify-between">
        <div>
          <div className="text-xs uppercase tracking-[0.28em] text-guava-accent">Library</div>
          <h2 className="mt-3 text-4xl font-semibold">Artists</h2>
          <p className="mt-2 text-sm text-guava-textMuted">Browse your collection alphabetically and jump into album detail.</p>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="grid gap-3">
          {artistsQuery.data?.map((artist) => (
            <button
              key={artist.id}
              onClick={() => openArtist(artist.id)}
              className={`rounded-2xl border px-4 py-4 text-left transition ${
                artist.id === selectedArtistId
                  ? "border-guava-accent bg-guava-accentMuted/40"
                  : "border-guava-border bg-guava-panel/80 hover:border-guava-accent/40 hover:bg-guava-panelAlt"
              }`}
            >
              <div className="text-lg font-medium">{artist.name}</div>
              <div className="mt-1 text-sm text-guava-textMuted">{artist.albumCount ?? 0} albums</div>
            </button>
          ))}

          {artistsQuery.isLoading ? (
            <div className="rounded-2xl border border-guava-border bg-guava-panel p-4 text-sm text-guava-textMuted">
              Loading artists...
            </div>
          ) : null}
        </div>

        <ArtistDetailPanel />
      </div>
    </section>
  );
}
