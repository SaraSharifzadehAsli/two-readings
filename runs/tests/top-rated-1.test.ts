import { describe, it, expect } from "vitest";
import { topRated } from "subject";

describe("topRated", () => {
  const list = [
    { name: "Cedar", rating: 3.5 },
    { name: "Basil", rating: 4.8 },
    { name: "Dill", rating: 2.1 },
    { name: "Anise", rating: 4.2 },
  ];

  it("returns the n highest-rated names, best first", () => {
    expect(topRated(list, 2)).toEqual(["Basil", "Anise"]);
  });

  it("returns only the best restaurant when n is 1", () => {
    expect(topRated(list, 1)).toEqual(["Basil"]);
  });

  it("returns all names in rating order when n equals the list length", () => {
    expect(topRated(list, list.length)).toEqual(["Basil", "Anise", "Cedar", "Dill"]);
  });

  it("returns all names when n exceeds the list length", () => {
    expect(topRated(list, 10)).toEqual(["Basil", "Anise", "Cedar", "Dill"]);
  });

  it("returns an empty array for an empty list", () => {
    expect(topRated([], 3)).toEqual([]);
  });

  it("keeps input order for equal ratings", () => {
    const tied = [
      { name: "Zest", rating: 4 },
      { name: "Mint", rating: 5 },
      { name: "Apple", rating: 4 },
      { name: "Kale", rating: 4 },
    ];

    expect(topRated(tied, 4)).toEqual(["Mint", "Zest", "Apple", "Kale"]);
  });

  it("picks the earlier entries when a tie crosses the cutoff", () => {
    const tied = [
      { name: "Zest", rating: 4 },
      { name: "Apple", rating: 4 },
      { name: "Kale", rating: 4 },
    ];

    expect(topRated(tied, 2)).toEqual(["Zest", "Apple"]);
  });

  it("compares decimal and negative ratings numerically", () => {
    const mixed = [
      { name: "Low", rating: -1 },
      { name: "High", rating: 10 },
      { name: "Mid", rating: 9.5 },
      { name: "Zero", rating: 0 },
    ];

    expect(topRated(mixed, 4)).toEqual(["High", "Mid", "Zero", "Low"]);
  });

  it("does not mutate the input list", () => {
    const input = list.map((r) => ({ ...r }));

    topRated(input, 2);

    expect(input).toEqual(list);
  });
});
