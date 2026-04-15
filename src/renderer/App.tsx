import { useEffect } from "react";
import { AppShell } from "./components/AppShell";
import { LoginView } from "./features/auth/LoginView";
import { useAuthStore } from "./store/authStore";
import { playerService } from "./services/player/playerService";
import { useSettingsStore } from "./store/settingsStore";

export function App() {
  const profile = useAuthStore((state) => state.profile);
  const theme = useSettingsStore((state) => state.theme);

  useEffect(() => {
    playerService.initialize();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  if (!profile) {
    return <LoginView />;
  }

  return <AppShell />;
}
