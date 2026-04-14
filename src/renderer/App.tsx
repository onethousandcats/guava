import { useEffect } from "react";
import { AppShell } from "./components/AppShell";
import { LoginView } from "./features/auth/LoginView";
import { useAuthStore } from "./store/authStore";
import { playerService } from "./services/player/playerService";

export function App() {
  const profile = useAuthStore((state) => state.profile);

  useEffect(() => {
    playerService.initialize();
  }, []);

  if (!profile) {
    return <LoginView />;
  }

  return <AppShell />;
}
