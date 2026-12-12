/**
 * Returns the names of the `n` highest-rated restaurants, best first.
 * `n` >= 1. Restaurants with equal ratings keep their order from the input.
 */
export function topRated(list: { name: string; rating: number }[], n: number): string[] {
  return [...list]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, n)
    .map((r) => r.name);
}
