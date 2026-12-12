export function cleanAddress(address: string): string {
  return address.trim().replace(/\s+/g, " ").replace(/ ,/g, ",");
}
