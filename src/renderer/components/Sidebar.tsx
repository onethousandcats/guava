import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useNavigationStore } from "@/store/navigationStore";

const items = [
  { key: "artists", label: "Artists" },
  { key: "albums", label: "Albums" },
  { key: "search", label: "Search" },
  { key: "queue", label: "Queue" },
  { key: "settings", label: "Settings" }
] as const;

export function Sidebar() {
  const profile = useAuthStore((state) => state.profile);
  const clearProfile = useAuthStore((state) => state.clearProfile);
  const activeView = useNavigationStore((state) => state.activeView);
  const setActiveView = useNavigationStore((state) => state.setActiveView);
  const setSearchQuery = useNavigationStore((state) => state.setSearchQuery);
  const [searchValue, setSearchValue] = useState("");

  return (
    <aside className="flex w-[280px] flex-col bg-guava-panel/95 px-5 py-6 backdrop-blur">
      <div className="mb-6">
        <input
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              setSearchQuery(searchValue);
            }
          }}
          placeholder="Artists, albums, tracks"
          className="w-full rounded-[4px] bg-white/70 px-3 py-2 text-sm text-guava-text outline-none transition focus:bg-white"
        />
      </div>

      <nav className="space-y-2">
        {items.map((item) => {
          const selected = activeView === item.key;

          return (
            <button
              key={item.key}
              onClick={() => setActiveView(item.key)}
              className={`flex w-full items-center rounded-[4px] px-4 py-3 text-left text-sm transition ${
                selected
                  ? "bg-guava-accent text-guava-text"
                  : "bg-transparent text-guava-textMuted hover:bg-guava-panelAlt/80 hover:text-guava-text"
              }`}
            >
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-[4px] bg-guava-panelAlt/70 p-4">
        <div className="text-sm font-medium">{profile?.username}</div>
        <div className="mt-1 text-xs text-guava-textMuted">
          Electron {window.guava?.versions.electron ?? "desktop"}
        </div>
        <button
          onClick={clearProfile}
          className="mt-4 w-full rounded-[4px] bg-white/55 px-3 py-2 text-sm text-guava-textMuted transition hover:bg-white/80 hover:text-guava-text"
        >
          Disconnect
        </button>
      </div>
    </aside>
  );
}
