export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((w) => w.match(/\p{L}/u)?.[0] ?? "")
    .map((c) => c.toUpperCase())
    .join("");
}
