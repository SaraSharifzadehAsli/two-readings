export function matches(dishName: string, query: string): boolean {
  return dishName.toUpperCase().includes(query.toUpperCase());
}
