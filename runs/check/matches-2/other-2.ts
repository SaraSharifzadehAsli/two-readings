export function matches(dishName: string, query: string): boolean {
  const name = dishName.toLowerCase();
  const q = query.toLowerCase();
  if (q === "") return true;
  const isWordChar = (c: string): boolean => /[\p{L}\p{M}\p{N}]/u.test(c);
  for (let i = name.indexOf(q); i !== -1; i = name.indexOf(q, i + 1)) {
    const before = name.charAt(i - 1);
    const after = name.charAt(i + q.length);
    if (!isWordChar(before) && !isWordChar(after)) return true;
  }
  return false;
}
