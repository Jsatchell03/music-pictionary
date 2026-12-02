const MINUTE = 60_000;

/** Countdown copy for a daily reset: "6h 14m", "14m". Never shows "0m" — under a minute is "1m". */
export function formatTimeLeft(ms: number): string {
  const totalMinutes = Math.max(1, Math.ceil(ms / MINUTE));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

/** Milliseconds from `now` until the ISO timestamp `at` (0 if it has passed). */
export function msUntil(at: string, now: Date): number {
  return Math.max(0, Date.parse(at) - now.getTime());
}
