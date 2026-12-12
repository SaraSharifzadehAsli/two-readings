import { describe, it, expect } from "vitest";
import { pageOf } from "subject";

describe("pageOf", () => {
  const dishes = ["soup", "salad", "pasta", "risotto", "steak", "cake", "sorbet"];

  it("returns the first dishes on page 1", () => {
    expect(pageOf(dishes, 1, 3)).toEqual(["soup", "salad", "pasta"]);
  });

  it("returns the next group on a middle page", () => {
    expect(pageOf(dishes, 2, 3)).toEqual(["risotto", "steak", "cake"]);
  });

  it("returns the remaining dishes on a partial last page", () => {
    expect(pageOf(dishes, 3, 3)).toEqual(["sorbet"]);
  });

  it("returns a full last page when the dishes divide evenly", () => {
    expect(pageOf(dishes.slice(0, 6), 2, 3)).toEqual(["risotto", "steak", "cake"]);
  });

  it("returns an empty array just past the last page", () => {
    expect(pageOf(dishes.slice(0, 6), 3, 3)).toEqual([]);
  });

  it("returns an empty array far past the last page", () => {
    expect(pageOf(dishes, 100, 3)).toEqual([]);
  });

  it("returns one dish per page when pageSize is 1", () => {
    expect(pageOf(dishes, 4, 1)).toEqual(["risotto"]);
  });

  it("returns every dish when pageSize equals the menu length", () => {
    expect(pageOf(dishes, 1, dishes.length)).toEqual(dishes);
  });

  it("returns every dish when pageSize exceeds the menu length", () => {
    expect(pageOf(dishes, 1, 50)).toEqual(dishes);
  });

  it("returns an empty array for an empty menu", () => {
    expect(pageOf([], 1, 3)).toEqual([]);
  });

  it("covers every dish exactly once, in order, across all pages", () => {
    const pages = [1, 2, 3, 4].flatMap((page) => pageOf(dishes, page, 2));
    expect(pages).toEqual(dishes);
  });

  it("does not mutate the input and returns a new array", () => {
    const input = [...dishes];
    const result = pageOf(input, 1, input.length);
    expect(input).toEqual(dishes);
    expect(result).not.toBe(input);
  });

  it("preserves object references", () => {
    const soup = { name: "soup" };
    const cake = { name: "cake" };
    expect(pageOf([soup, cake], 2, 1)[0]).toBe(cake);
  });
});
