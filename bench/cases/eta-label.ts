/**
 * Shows the delivery estimate rounded to 5 minutes, like "25 min".
 * `minutes` is a whole number >= 1. The label never shows less than 5 min.
 */
export function etaLabel(minutes: number): string {
  return `${Math.max(5, Math.round(minutes / 5) * 5)} min`;
}
