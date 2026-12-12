import { describe, it, expect } from "vitest";
import { topRated } from "subject";

describe("topRated", () => {
  const list = [
    { name: "Bistro", rating: 3.5 },
    { name: "Cantina", rating: 4.8 },
    { name: "Diner", rating: 2.9 },
    { name: "Eatery", rating: 4.2 },
  ];

  it("returns the single highest-rated name when n is 1", () => {
    expect(topRated(list, 1)).toEqual(["Cantina"]);
  });

  it("returns the top n names, best first", () => {
    expect(topRated(list, 3)).toEqual(["Cantina", "Eatery", "Bistro"]);
  });

  it("returns all names sorted when n equals the list length", () => {
    expect(topRated(list, 4)).toEqual(["Cantina", "Eatery", "Bistro", "Diner"]);
  });

  it("returns all names sorted when n exceeds the list length", () => {
    expect(topRated(list, 10)).toEqual(["Cantina", "Eatery", "Bistro", "Diner"]);
  });

  it("returns an empty array for an empty list", () => {
    expect(topRated([], 3)).toEqual([]);
  });

  it("keeps input order for equal ratings", () => {
    const tied = [
      { name: "Zed", rating: 4 },
      { name: "Top", rating: 5 },
      { name: "Amy", rating: 4 },
      { name: "Mid", rating: 4 },
    ];
    expect(topRated(tied, 4)).toEqual(["Top", "Zed", "Amy", "Mid"]);
  });

  it("picks the earlier entries when a tie crosses the cutoff", () => {
    const tied = [
      { name: "First", rating: 4 },
      { name: "Second", rating: 4 },
      { name: "Third", rating: 4 },
    ];
    expect(topRated(tied, 2)).toEqual(["First", "Second"]);
  });

  it("does not mutate the input list", () => {
    const input = list.map((r) => ({ ...r }));
    topRated(input, 2);
    expect(input).toEqual(list);
  });
});
