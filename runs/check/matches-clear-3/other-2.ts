export function matches(dishName: string, query: string): boolean {
  const fold = (s: string): string => s.normalize("NFC").toLowerCase().normalize("NFC");
  return fold(dishName).includes(fold(query));
}
