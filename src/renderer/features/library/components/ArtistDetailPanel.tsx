import { useQuery } from "@tanstack/react-query";
import { subsonicClient } from "@/services/subsonic/subsonicClient";
import { useNavigationStore } from "@/store/navigationStore";

export function ArtistDetailPanel() {
  const selectedArtistId = useNavigationStore((state) => state.selectedArtistId);
  const openAlbum = useNavigationStore((state) => state.openAlbum);

  const artistQuery = useQuery({
    queryKey: ["artist", selectedArtistId],
    queryFn: ({ signal }) => subsonicClient.getArtist(selectedArtistId!, signal),
    enabled: Boolean(selectedArtistId)
  });

  if (!selectedArtistId) {
    return (
      <div className="rounded-[28px] border border-dashed border-guava-border bg-guava-panel/70 p-8 text-sm text-guava-textMuted">
        Select an artist to inspect albums and jump into playback.
      </div>
    );
  }

  if (artistQuery.isLoading) {
    return (
      <div className="rounded-[28px] border border-guava-border bg-guava-panel/70 p-8 text-sm text-guava-textMuted">
        Loading artist...
      </div>
    );
  }

  const artist = artistQuery.data;

  return (
    <div className="rounded-[28px] border border-guava-border bg-guava-panel/90 p-8">
      <div className="text-xs uppercase tracking-[0.28em] text-guava-accent">Selected Artist</div>
      <h3 className="mt-3 text-3xl font-semibold">{artist?.name}</h3>
      <p className="mt-2 text-sm text-guava-textMuted">{artist?.album?.length ?? 0} albums available</p>

      <div className="mt-8 space-y-3">
        {artist?.album?.map((album) => (
          <button
            key={album.id}
            onClick={() => openAlbum(album.id)}
            className="flex w-full items-center justify-between rounded-2xl border border-guava-border bg-white/70 px-4 py-4 text-left transition hover:border-guava-accent/60"
          >
            <div>
              <div className="font-medium">{album.title ?? album.name}</div>
              <div className="mt-1 text-sm text-guava-textMuted">{album.year ?? "Unknown year"}</div>
            </div>
            <div className="text-xs uppercase tracking-[0.24em] text-guava-textMuted">Open</div>
          </button>
        ))}
      </div>
    </div>
  );
}
