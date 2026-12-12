// Other reading: round up to the next multiple of 5, so the estimate is never too early.
export function etaLabel(minutes: number): string {
  return `${Math.max(5, Math.ceil(minutes / 5) * 5)} min`;
}
