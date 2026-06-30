/**
 * Format a follower/view count into a human-readable short string.
 * e.g. 1_200_000 → "1.2M", 45_000 → "45.0K"
 */
export function formatCount(count: number): string {
  if (count >= 1_000_000) {
    return (count / 1_000_000).toFixed(1) + "M";
  }
  if (count >= 1_000) {
    return (count / 1_000).toFixed(1) + "K";
  }
  return count.toString();
}

/**
 * Format an engagement rate (0–1 decimal) into a percentage string.
 * e.g. 0.0125 → "1.25%"
 */
export function formatEngagementRate(rate: number | undefined): string {
  if (rate === undefined || rate === null) return "N/A";
  return (rate * 100).toFixed(2) + "%";
}
