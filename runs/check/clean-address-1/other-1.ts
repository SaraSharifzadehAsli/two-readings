export function cleanAddress(address: string): string {
  return address
    .replace(/ +/g, " ")
    .replace(/^ | $/gm, "");
}
