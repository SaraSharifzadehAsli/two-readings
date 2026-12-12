export function matches(dishName: string, query: string): boolean {
  const fold = (s: string): string => s.toUpperCase().toLowerCase();
  return fold(dishName).includes(fold(query));
}
