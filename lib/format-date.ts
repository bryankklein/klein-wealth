// Dates are shown in Eastern time everywhere. Without this, Vercel's servers
// (which run on UTC) can show an evening post with the next day's date.
export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "America/New_York",
  });
}

export function formatMonthYear(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "America/New_York",
  });
}
