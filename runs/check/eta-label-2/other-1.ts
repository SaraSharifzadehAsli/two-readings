export function etaLabel(minutes: number): string {
  return `${Math.max(5, Math.ceil(minutes / 5) * 5)} min`;
}
