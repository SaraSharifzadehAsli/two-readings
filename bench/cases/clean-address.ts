/**
 * Removes extra spaces from an address typed by the customer.
 */
export function cleanAddress(address: string): string {
  return address.trim().replace(/\s+/g, " ");
}
