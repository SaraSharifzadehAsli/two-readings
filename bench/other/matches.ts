// Other reading: "contains" is an exact match, so upper and lower case must agree.
export function matches(dishName: string, query: string): boolean {
  return dishName.includes(query);
}
