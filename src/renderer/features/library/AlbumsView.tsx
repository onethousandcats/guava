import { useQuery } from "@tanstack/react-query";
import { subsonicClient } from "@/services/subsonic/subsonicClient";
import { useNavigationStore } from "@/store/navigationStore";
import { AlbumDetailView } from "./components/AlbumDetailView";

export function AlbumsView() {
  const selectedAlbumId = useNavigationStore((state) => state.selectedAlbumId);
  const openAlbum = useNavigationStore((state) => state.openAlbum);

  const albumsQuery = useQuery({
    queryKey: ["albums"],
    queryFn: ({ signal }) => subsonicClient.getAlbumList(signal)
  });

  return (
    <section>
      <header className="mb-8">
        <div className="text-xs uppercase tracking-[0.28em] text-guava-accent">Library</div>
        <h2 className="mt-3 text-4xl font-semibold">Albums</h2>
        <p className="mt-2 text-sm text-guava-textMuted">Alphabetical list from your server with track-level playback.</p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="grid gap-3">
          {albumsQuery.data?.map((album) => (
            <button
              key={album.id}
              onClick={() => openAlbum(album.id)}
              className={`rounded-2xl border px-4 py-4 text-left transition ${
                album.id === selectedAlbumId
                  ? "border-guava-accent bg-guava-accentMuted/40"
                  : "border-guava-border bg-guava-panel/80 hover:border-guava-accent/40 hover:bg-guava-panelAlt"
              }`}
            >
              <div className="font-medium">{album.title ?? album.name}</div>
              <div className="mt-1 text-sm text-guava-textMuted">
                {album.artist ?? "Unknown artist"} {album.year ? `• ${album.year}` : ""}
              </div>
            </button>
          ))}

          {albumsQuery.isLoading ? (
            <div className="rounded-2xl border border-guava-border bg-guava-panel p-4 text-sm text-guava-textMuted">
              Loading albums...
            </div>
          ) : null}
        </div>

        <AlbumDetailView albumId={selectedAlbumId} />
      </div>
    </section>
  );
}
