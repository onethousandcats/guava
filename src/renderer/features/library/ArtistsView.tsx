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
      {selectedArtistId ? (
        <ArtistDetailPanel />
      ) : (
        <>
          <header className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-4xl font-semibold">Artists</h2>
              <p className="mt-2 text-sm text-guava-textMuted">Browse your collection in a grid, then open an artist for albums and playback actions.</p>
            </div>
          </header>

          <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6">
            {artistsQuery.data?.map((artist) => (
              <button
                key={artist.id}
                onClick={() => openArtist(artist.id)}
                className="rounded-[4px] bg-guava-panel/85 p-3 text-left transition hover:-translate-y-0.5 hover:bg-guava-panelAlt"
              >
                <div className="aspect-square overflow-hidden rounded-[4px] bg-guava-panelAlt">
                  {artist.coverArt ? (
                    <img
                      src={subsonicClient.coverArtUrl(artist.coverArt, 480)}
                      alt={artist.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-3xl font-semibold text-guava-textMuted/60">
                      {artist.name.slice(0, 1)}
                    </div>
                  )}
                </div>
                <div className="mt-3 text-sm font-semibold">{artist.name}</div>
                <div className="mt-1 text-xs text-guava-textMuted">{artist.albumCount ?? 0} albums</div>
              </button>
            ))}

            {artistsQuery.isLoading ? (
              <div className="rounded-[4px] bg-guava-panel p-5 text-sm text-guava-textMuted">
                Loading artists...
              </div>
            ) : null}
          </div>
        </>
      )}
    </section>
  );
}
