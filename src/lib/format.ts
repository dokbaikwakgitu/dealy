
const MINUTE_IN_MS = 60_000;
const HOUR_IN_MS = 60 * MINUTE_IN_MS;
const DAY_IN_MS = 24 * HOUR_IN_MS;
const WEEK_IN_MS = 7 * DAY_IN_MS;

export function formatRelativeTime(
  isoString: string,
  now: Date = new Date(),
): string {
  const time = new Date(isoString).getTime();

  if (Number.isNaN(time)) {
    return "Unknown time";
  }

  const elapsed = now.getTime() - time;

  if (elapsed < MINUTE_IN_MS) return "Just now";
  if (elapsed < HOUR_IN_MS) return `${Math.floor(elapsed / MINUTE_IN_MS)}m ago`;
  if (elapsed < DAY_IN_MS) return `${Math.floor(elapsed / HOUR_IN_MS)}h ago`;
  if (elapsed < WEEK_IN_MS) return `${Math.floor(elapsed / DAY_IN_MS)}d ago`;

  return formatShortDate(isoString);
}

export function formatShortDate(isoString: string): string {
  const date = new Date(isoString);

  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
