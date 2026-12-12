export function matches(dishName: string, query: string): boolean {
  if (query === "") return true;
  const escaped = query.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp("(?<![\\p{L}\\p{N}])" + escaped + "(?![\\p{L}\\p{N}])", "u");
  return pattern.test(dishName.toLowerCase());
}
