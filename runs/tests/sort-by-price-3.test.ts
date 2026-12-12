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

  it("compares prices numerically, including decimals", () => {
    const dishes = [
      { name: "A", price: 100 },
      { name: "B", price: 9.5 },
      { name: "C", price: 9.05 },
      { name: "D", price: 20 },
    ];

    expect(sortByPrice(dishes).map((d) => d.price)).toEqual([9.05, 9.5, 20, 100]);
  });

  it("keeps the original order of dishes with the same price", () => {
    const dishes = [
      { name: "Waffles", price: 10 },
      { name: "Toast", price: 5 },
      { name: "Pancakes", price: 10 },
      { name: "Bagel", price: 5 },
      { name: "Crepes", price: 10 },
    ];

    expect(sortByPrice(dishes).map((d) => d.name)).toEqual([
      "Toast",
      "Bagel",
      "Waffles",
      "Pancakes",
      "Crepes",
    ]);
  });

  it("returns a new array without mutating the input", () => {
    const dishes = [
      { name: "Steak", price: 25 },
      { name: "Soup", price: 6 },
    ];

    const result = sortByPrice(dishes);

    expect(result).not.toBe(dishes);
    expect(dishes).toEqual([
      { name: "Steak", price: 25 },
      { name: "Soup", price: 6 },
    ]);
  });

  it("returns a new array even when the input is already sorted", () => {
    const dishes = [
      { name: "Soup", price: 6 },
      { name: "Steak", price: 25 },
    ];

    const result = sortByPrice(dishes);

    expect(result).not.toBe(dishes);
    expect(result).toEqual(dishes);
  });

  it("returns a new empty array for empty input", () => {
    const dishes: { name: string; price: number }[] = [];

    const result = sortByPrice(dishes);

    expect(result).toEqual([]);
    expect(result).not.toBe(dishes);
  });

  it("handles a single dish", () => {
    expect(sortByPrice([{ name: "Soup", price: 6 }])).toEqual([
      { name: "Soup", price: 6 },
    ]);
  });
});
