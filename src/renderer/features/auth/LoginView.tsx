import { FormEvent, useMemo, useState } from "react";
import { subsonicClient } from "@/services/subsonic/subsonicClient";
import { queryClient } from "@/services/queryClient";
import { useAuthStore } from "@/store/authStore";

export function LoginView() {
  const savedProfile = useAuthStore((state) => state.profile);
  const saveProfile = useAuthStore((state) => state.saveProfile);
  const [serverUrl, setServerUrl] = useState(savedProfile?.serverUrl ?? "");
  const [username, setUsername] = useState(savedProfile?.username ?? "");
  const [password, setPassword] = useState(savedProfile?.password ?? "");
  const [status, setStatus] = useState<string | null>(null);
  const [isTesting, setIsTesting] = useState(false);

  const profile = useMemo(
    () => ({
      serverUrl,
      username,
      password
    }),
    [password, serverUrl, username]
  );

  const testConnection = async () => {
    setIsTesting(true);
    setStatus(null);
    try {
      subsonicClient.setProfile(profile);
      await subsonicClient.ping(profile);
      setStatus("Connection successful. Ready to save.");
      return true;
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to connect.");
      return false;
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    const ok = await testConnection();
    if (!ok) {
      return;
    }

    saveProfile(profile);
    queryClient.clear();
  };

  return (
    <div className="flex min-h-full items-center justify-center bg-guava-bg px-6 py-10">
      <div className="grid w-full max-w-5xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[32px] border border-guava-border bg-guava-panel p-10 shadow-glow">
          <div className="text-xs uppercase tracking-[0.35em] text-guava-accent">Guava</div>
          <h1 className="mt-5 max-w-lg text-5xl font-semibold leading-tight">
            Native playback for your self-hosted collection.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-guava-textMuted">
            Connect Guava to Navidrome or any Subsonic-compatible server and start with a focused desktop slice:
            browsing, search, queue, and playback.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {["Artists and albums", "Fast search", "Persistent queue"].map((item) => (
              <div key={item} className="rounded-2xl border border-guava-border bg-white/65 p-4 text-sm text-guava-textMuted">
                {item}
              </div>
            ))}
          </div>
        </section>

        <form onSubmit={handleSave} className="rounded-[32px] border border-guava-border bg-guava-panelAlt/70 p-8">
          <div className="text-sm font-medium text-guava-textMuted">Sign in to your server</div>

          <div className="mt-6 space-y-4">
            <Field label="Server URL" value={serverUrl} onChange={setServerUrl} placeholder="https://navidrome.example.com" />
            <Field label="Username" value={username} onChange={setUsername} placeholder="music" />
            <Field label="Password" type="password" value={password} onChange={setPassword} placeholder="your password" />
          </div>

          <div className="mt-6 rounded-2xl border border-guava-border bg-white/65 p-4 text-sm text-guava-textMuted">
            Subsonic auth is centralized in the client and uses token-based requests generated in the preload bridge.
          </div>

          {status ? (
            <div className="mt-4 rounded-2xl border border-guava-border bg-white/65 px-4 py-3 text-sm text-guava-textMuted">
              {status}
            </div>
          ) : null}

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => void testConnection()}
              disabled={isTesting}
              className="flex-1 rounded-2xl border border-guava-border px-4 py-3 text-sm text-guava-text transition hover:border-guava-accent disabled:opacity-50"
            >
              {isTesting ? "Testing..." : "Test connection"}
            </button>
            <button
              type="submit"
              disabled={isTesting}
              className="flex-1 rounded-2xl bg-guava-accent px-4 py-3 text-sm font-semibold text-guava-text transition hover:brightness-110 disabled:opacity-50"
            >
              Save profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
}

function Field({ label, value, onChange, placeholder, type = "text" }: FieldProps) {
  return (
    <label className="block">
      <div className="mb-2 text-xs uppercase tracking-[0.24em] text-guava-textMuted">{label}</div>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-guava-border bg-white/75 px-4 py-3 text-sm text-guava-text outline-none transition focus:border-guava-accent"
      />
    </label>
  );
}
