import { describe, it, expect } from "vitest";
import { sortByPrice } from "subject";

describe("sortByPrice", () => {
  it("sorts dishes by price in ascending order", () => {
    const dishes = [
      { name: "Steak", price: 30 },
      { name: "Soup", price: 8 },
      { name: "Pasta", price: 15 },
    ];

    expect(sortByPrice(dishes)).toEqual([
      { name: "Soup", price: 8 },
      { name: "Pasta", price: 15 },
      { name: "Steak", price: 30 },
    ]);
  });

  it("sorts numerically rather than lexicographically", () => {
    const result = sortByPrice([
      { name: "A", price: 100 },
      { name: "B", price: 9 },
      { name: "C", price: 25 },
    ]);

    expect(result.map((d) => d.price)).toEqual([9, 25, 100]);
  });

  it("handles decimal, zero and negative prices", () => {
    const result = sortByPrice([
      { name: "A", price: 2.5 },
      { name: "B", price: 0 },
      { name: "C", price: -1 },
      { name: "D", price: 2.25 },
    ]);

    expect(result.map((d) => d.price)).toEqual([-1, 0, 2.25, 2.5]);
  });

  it("keeps the original order of dishes with the same price", () => {
    const result = sortByPrice([
      { name: "Zucchini", price: 10 },
      { name: "Bread", price: 5 },
      { name: "Apple pie", price: 10 },
      { name: "Mousse", price: 10 },
    ]);

    expect(result.map((d) => d.name)).toEqual([
      "Bread",
      "Zucchini",
      "Apple pie",
      "Mousse",
    ]);
  });

  it("returns a new array without mutating the input", () => {
    const dishes = [
      { name: "Steak", price: 30 },
      { name: "Soup", price: 8 },
    ];
    const snapshot = structuredClone(dishes);

    const result = sortByPrice(dishes);

    expect(result).not.toBe(dishes);
    expect(dishes).toEqual(snapshot);
  });

  it("returns a new empty array for empty input", () => {
    const dishes: { name: string; price: number }[] = [];
    const result = sortByPrice(dishes);

    expect(result).toEqual([]);
    expect(result).not.toBe(dishes);
  });

  it("returns a new array for a single dish", () => {
    const dishes = [{ name: "Soup", price: 8 }];
    const result = sortByPrice(dishes);

    expect(result).toEqual([{ name: "Soup", price: 8 }]);
    expect(result).not.toBe(dishes);
  });
});
