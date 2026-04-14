export function formatDuration(totalSeconds?: number) {
  if (!Number.isFinite(totalSeconds) || !totalSeconds) {
    return "0:00";
  }

  const seconds = Math.floor(totalSeconds);
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}
