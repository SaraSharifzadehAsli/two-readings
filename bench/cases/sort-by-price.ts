/**
 * Sorts dishes by price. Returns a new array; dishes with the same price keep their order.
 */
export function sortByPrice(dishes: { name: string; price: number }[]) {
  return [...dishes].sort((a, b) => a.price - b.price);
}
