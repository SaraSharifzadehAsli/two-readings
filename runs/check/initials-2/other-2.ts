export function initials(name: string): string {
  return name
    .split(/[\s\-]+/)
    .filter(Boolean)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}
