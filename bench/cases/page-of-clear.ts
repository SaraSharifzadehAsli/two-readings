/**
 * Returns the dishes shown on page `page` of the menu, `pageSize` dishes per page.
 * Pages are numbered from 1, so page 1 holds the first `pageSize` dishes.
 * `page` and `pageSize` are whole numbers >= 1.
 */
export function pageOf<T>(dishes: T[], page: number, pageSize: number): T[] {
  return dishes.slice((page - 1) * pageSize, page * pageSize);
}
