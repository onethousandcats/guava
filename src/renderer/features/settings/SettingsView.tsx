import type { AppTheme } from "@shared/types";
import { useSettingsStore } from "@/store/settingsStore";

const themes: Array<{
  id: AppTheme;
  name: string;
  description: string;
  swatches: string[];
}> = [
  {
    id: "digital-sunset",
    name: "Digital Sunset",
    description: "Warm cream, honey gold, and the current Guava glow.",
    swatches: ["#fff9ec", "#fff3c9", "#f3c84b", "#3c2c0f"]
  },
  {
    id: "light",
    name: "Light",
    description: "White and light grey with a crisp, minimal feel.",
    swatches: ["#f7f7f8", "#ffffff", "#eeeff2", "#181a20"]
  },
  {
    id: "dark",
    name: "Dark",
    description: "Black and dark grey with warm highlights for contrast.",
    swatches: ["#0c0c0e", "#16161a", "#222228", "#f4b44c"]
  }
];

export function SettingsView() {
  const theme = useSettingsStore((state) => state.theme);
  const setTheme = useSettingsStore((state) => state.setTheme);

  return (
    <section>
      <header className="mb-8">
        <h2 className="text-4xl font-semibold">Settings</h2>
        <p className="mt-2 text-sm text-guava-textMuted">Choose how Guava looks across the whole app.</p>
      </header>

      <div className="max-w-4xl space-y-4">
        {themes.map((option) => {
          const selected = option.id === theme;

          return (
            <button
              key={option.id}
              onClick={() => setTheme(option.id)}
              className={`w-full rounded-[4px] p-5 text-left transition ${
                selected ? "bg-guava-accentMuted/50" : "bg-guava-panel/90 hover:bg-guava-panelAlt/80"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-lg font-semibold">{option.name}</div>
                  <div className="mt-1 text-sm text-guava-textMuted">{option.description}</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    {option.swatches.map((swatch) => (
                      <span
                        key={swatch}
                        className="h-6 w-6 rounded-full"
                        style={{ backgroundColor: swatch }}
                      />
                    ))}
                  </div>
                  <span
                    className={`rounded-[4px] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] ${
                      selected ? "bg-guava-accent text-guava-text" : "bg-white/60 text-guava-textMuted"
                    }`}
                  >
                    {selected ? "Active" : "Use"}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
