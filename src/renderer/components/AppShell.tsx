import { useMemo } from "react";
import { Sidebar } from "./Sidebar";
import { NowPlayingBar } from "./NowPlayingBar";
import { TitleBar } from "./TitleBar";
import { ArtistsView } from "@/features/library/ArtistsView";
import { AlbumsView } from "@/features/library/AlbumsView";
import { SearchView } from "@/features/search/SearchView";
import { QueueView } from "@/features/queue/QueueView";
import { SettingsView } from "@/features/settings/SettingsView";
import { useNavigationStore } from "@/store/navigationStore";

export function AppShell() {
  const activeView = useNavigationStore((state) => state.activeView);

  const content = useMemo(() => {
    switch (activeView) {
      case "artists":
        return <ArtistsView />;
      case "albums":
        return <AlbumsView />;
      case "search":
        return <SearchView />;
      case "queue":
        return <QueueView />;
      case "settings":
        return <SettingsView />;
      default:
        return null;
    }
  }, [activeView]);

  return (
    <div className="flex h-full flex-col bg-guava-bg text-guava-text">
      <TitleBar />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main className="min-h-0 flex-1 overflow-y-auto bg-guava-bg px-8 py-8">
          {content}
        </main>
      </div>
      <NowPlayingBar />
    </div>
  );
}
