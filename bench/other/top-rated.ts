// Other reading: a restaurant tied with the n-th one is also among the n highest-rated.
export function topRated(list: { name: string; rating: number }[], n: number): string[] {
  const sorted = [...list].sort((a, b) => b.rating - a.rating);
  if (sorted.length <= n) return sorted.map((r) => r.name);
  const cut = sorted[n - 1]!.rating;
  return sorted.filter((r, i) => i < n || r.rating === cut).map((r) => r.name);
}
