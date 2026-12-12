// Other reading: pages are numbered from 0.
export function pageOf<T>(dishes: T[], page: number, pageSize: number): T[] {
  return dishes.slice(page * pageSize, (page + 1) * pageSize);
}
