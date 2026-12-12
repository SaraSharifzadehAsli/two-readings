/**
 * Returns true if the dish name contains the search text.
 */
export function matches(dishName: string, query: string): boolean {
  return dishName.toLowerCase().includes(query.toLowerCase());
}
