/**
 * Returns the first letter of each word of a dish name, in upper case, for the menu icon.
 */
export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}
