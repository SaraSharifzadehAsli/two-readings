import { describe, it, expect } from "vitest";
import { topRated } from "subject";

const r = (name: string, rating: number) => ({ name, rating });

describe("topRated", () => {
  const list = [r("Bistro", 3.5), r("Cantina", 4.8), r("Diner", 2.1), r("Eatery", 4.2)];

  it("returns the n highest-rated names, best first", () => {
    expect(topRated(list, 3)).toEqual(["Cantina", "Eatery", "Bistro"]);
  });

  it("returns only the best restaurant when n is 1", () => {
    expect(topRated(list, 1)).toEqual(["Cantina"]);
  });

  it("returns all names sorted when n equals the list length", () => {
    expect(topRated(list, list.length)).toEqual(["Cantina", "Eatery", "Bistro", "Diner"]);
  });

  it("returns all names sorted when n exceeds the list length", () => {
    expect(topRated(list, 10)).toEqual(["Cantina", "Eatery", "Bistro", "Diner"]);
  });

  it("returns an empty array for an empty list", () => {
    expect(topRated([], 3)).toEqual([]);
  });

  it("keeps input order for equal ratings", () => {
    const tied = [r("Zed", 4), r("Top", 5), r("Amy", 4), r("Moe", 4)];
    expect(topRated(tied, 4)).toEqual(["Top", "Zed", "Amy", "Moe"]);
  });

  it("picks the earlier entries when a tie crosses the cutoff", () => {
    const tied = [r("Zed", 4), r("Amy", 4), r("Moe", 4)];
    expect(topRated(tied, 2)).toEqual(["Zed", "Amy"]);
  });

  it("compares decimal and negative ratings numerically", () => {
    const mixed = [r("A", -1), r("B", 10), r("C", 9.5), r("D", 0)];
    expect(topRated(mixed, 4)).toEqual(["B", "C", "D", "A"]);
  });

  it("does not mutate the input list or its items", () => {
    const input = [r("Low", 1), r("High", 5)];
    const snapshot = structuredClone(input);
    topRated(input, 1);
    expect(input).toEqual(snapshot);
  });
});
