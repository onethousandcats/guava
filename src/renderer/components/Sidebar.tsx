import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useNavigationStore } from "@/store/navigationStore";

const items = [
  { key: "artists", label: "Artists" },
  { key: "albums", label: "Albums" },
  { key: "search", label: "Search" },
  { key: "queue", label: "Queue" }
] as const;

export function Sidebar() {
  const profile = useAuthStore((state) => state.profile);
  const clearProfile = useAuthStore((state) => state.clearProfile);
  const activeView = useNavigationStore((state) => state.activeView);
  const setActiveView = useNavigationStore((state) => state.setActiveView);
  const setSearchQuery = useNavigationStore((state) => state.setSearchQuery);
  const [searchValue, setSearchValue] = useState("");

  return (
    <aside className="flex w-[280px] flex-col border-r border-guava-border bg-guava-panel/95 px-5 py-6 backdrop-blur">
      <div className="mb-8">
        <div className="text-xs uppercase tracking-[0.35em] text-guava-accent">Guava</div>
        <h1 className="mt-2 text-3xl font-semibold">Your library, local-first.</h1>
        <p className="mt-2 text-sm text-guava-textMuted">
          Connected to {profile?.serverUrl.replace(/^https?:\/\//, "")}
        </p>
      </div>

      <div className="mb-6 rounded-2xl border border-guava-border bg-guava-panelAlt/70 p-3 shadow-glow">
        <label className="mb-2 block text-xs uppercase tracking-[0.24em] text-guava-textMuted">
          Quick Search
        </label>
        <input
          value={searchValue}
          onChange={(event) => setSearchValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              setSearchQuery(searchValue);
            }
          }}
          placeholder="Artists, albums, tracks"
          className="w-full rounded-xl border border-guava-border bg-white/70 px-3 py-2 text-sm text-guava-text outline-none transition focus:border-guava-accent"
        />
      </div>

      <nav className="space-y-2">
        {items.map((item) => {
          const selected = activeView === item.key;

          return (
            <button
              key={item.key}
              onClick={() => setActiveView(item.key)}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm transition ${
                selected
                  ? "bg-guava-accent text-guava-text"
                  : "bg-transparent text-guava-textMuted hover:bg-guava-panelAlt hover:text-guava-text"
              }`}
            >
              <span>{item.label}</span>
              <span className="text-xs uppercase tracking-[0.2em]">{selected ? "Open" : ""}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-guava-border bg-guava-panelAlt/70 p-4">
        <div className="text-sm font-medium">{profile?.username}</div>
        <div className="mt-1 text-xs text-guava-textMuted">
          Electron {window.guava?.versions.electron ?? "desktop"}
        </div>
        <button
          onClick={clearProfile}
          className="mt-4 w-full rounded-xl border border-guava-border px-3 py-2 text-sm text-guava-textMuted transition hover:border-red-400 hover:text-guava-text"
        >
          Disconnect
        </button>
      </div>
    </aside>
  );
}
