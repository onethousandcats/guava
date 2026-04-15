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
      {selectedAlbumId ? (
        <AlbumDetailView albumId={selectedAlbumId} />
      ) : (
        <>
          <header className="mb-8">
            <h2 className="text-4xl font-semibold">Albums</h2>
            <p className="mt-2 text-sm text-guava-textMuted">Browse your collection by album, then open one for tracks and playback.</p>
          </header>

          <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-6">
            {albumsQuery.data?.map((album) => (
              <button
                key={album.id}
                onClick={() => openAlbum(album.id)}
                className="rounded-[4px] bg-guava-panel/85 p-3 text-left transition hover:-translate-y-0.5 hover:bg-guava-panelAlt"
              >
                <div className="aspect-square overflow-hidden rounded-[4px] bg-guava-panelAlt">
                  {album.coverArt ? (
                    <img
                      src={subsonicClient.coverArtUrl(album.coverArt, 480)}
                      alt={album.title ?? album.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-3xl font-semibold text-guava-textMuted/60">
                      {(album.title ?? album.name)?.slice(0, 1)}
                    </div>
                  )}
                </div>
                <div className="mt-3 text-sm font-semibold">{album.title ?? album.name}</div>
                <div className="mt-1 text-xs text-guava-textMuted">
                  {album.artist ?? "Unknown artist"} {album.year ? `• ${album.year}` : ""}
                </div>
              </button>
            ))}

            {albumsQuery.isLoading ? (
              <div className="rounded-[4px] bg-guava-panel p-4 text-sm text-guava-textMuted">
                Loading albums...
              </div>
            ) : null}
          </div>
        </>
      )}
    </section>
  );
}
