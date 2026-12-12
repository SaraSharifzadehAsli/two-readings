/**
 * Shows the delivery estimate rounded to the nearest multiple of 5 minutes
 * (22 shows "20 min", 23 shows "25 min"), like "25 min".
 * `minutes` is a whole number >= 1. The label never shows less than 5 min.
 */
export function etaLabel(minutes: number): string {
  return `${Math.max(5, Math.round(minutes / 5) * 5)} min`;
}
