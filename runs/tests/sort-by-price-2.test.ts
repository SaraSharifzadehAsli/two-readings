import { describe, it, expect } from "vitest";
import { sortByPrice } from "subject";

describe("sortByPrice", () => {
  it("sorts dishes by price in ascending order", () => {
    const dishes = [
      { name: "Steak", price: 25 },
      { name: "Soup", price: 6 },
      { name: "Pasta", price: 14 },
    ];

    expect(sortByPrice(dishes)).toEqual([
      { name: "Soup", price: 6 },
      { name: "Pasta", price: 14 },
      { name: "Steak", price: 25 },
    ]);
  });

  it("compares prices numerically, not as strings", () => {
    const dishes = [
      { name: "A", price: 100 },
      { name: "B", price: 9 },
      { name: "C", price: 20 },
    ];

    expect(sortByPrice(dishes).map((d) => d.price)).toEqual([9, 20, 100]);
  });

  it("handles decimal, zero and negative prices", () => {
    const dishes = [
      { name: "A", price: 2.5 },
      { name: "B", price: 0 },
      { name: "C", price: -1 },
      { name: "D", price: 2.05 },
    ];

    expect(sortByPrice(dishes).map((d) => d.price)).toEqual([-1, 0, 2.05, 2.5]);
  });

  it("keeps the original order of dishes with the same price", () => {
    const dishes = [
      { name: "Tacos", price: 10 },
      { name: "Burger", price: 12 },
      { name: "Salad", price: 10 },
      { name: "Curry", price: 12 },
      { name: "Bagel", price: 10 },
    ];

    expect(sortByPrice(dishes).map((d) => d.name)).toEqual([
      "Tacos",
      "Salad",
      "Bagel",
      "Burger",
      "Curry",
    ]);
  });

  it("returns a new array and does not mutate the input", () => {
    const dishes = [
      { name: "Steak", price: 25 },
      { name: "Soup", price: 6 },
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

  it("returns a single dish unchanged", () => {
    const dishes = [{ name: "Soup", price: 6 }];

    expect(sortByPrice(dishes)).toEqual([{ name: "Soup", price: 6 }]);
  });
});
