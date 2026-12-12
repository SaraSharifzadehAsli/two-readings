export function matches(dishName: string, query: string): boolean {
  const fold = (s: string) => s.normalize("NFD").toLowerCase();
  return fold(dishName).includes(fold(query));
}
