/**
 * Returns true if the dish name contains the search text, ignoring upper and
 * lower case ("pizza" matches "Pizza Margherita").
 */
export function matches(dishName: string, query: string): boolean {
  return dishName.toLowerCase().includes(query.toLowerCase());
}
