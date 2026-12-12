// Other reading: most expensive first.
export function sortByPrice(dishes: { name: string; price: number }[]) {
  return [...dishes].sort((a, b) => b.price - a.price);
}
