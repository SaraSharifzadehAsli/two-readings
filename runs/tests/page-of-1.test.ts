import { describe, it, expect } from "vitest";
import { pageOf } from "subject";

describe("pageOf", () => {
  const dishes = ["soup", "salad", "pasta", "risotto", "steak", "cake", "sorbet"];

  it("returns the first page", () => {
    expect(pageOf(dishes, 1, 3)).toEqual(["soup", "salad", "pasta"]);
  });

  it("returns a middle page", () => {
    expect(pageOf(dishes, 2, 3)).toEqual(["risotto", "steak", "cake"]);
  });

  it("returns a partial last page", () => {
    expect(pageOf(dishes, 3, 3)).toEqual(["sorbet"]);
  });

  it("returns a full last page when the dishes divide evenly", () => {
    expect(pageOf(["a", "b", "c", "d"], 2, 2)).toEqual(["c", "d"]);
  });

  it("returns an empty array for the page just after the last one", () => {
    expect(pageOf(["a", "b", "c", "d"], 3, 2)).toEqual([]);
  });

  it("returns an empty array for a page far past the end", () => {
    expect(pageOf(dishes, 100, 3)).toEqual([]);
  });

  it("returns one dish per page when pageSize is 1", () => {
    expect(pageOf(dishes, 4, 1)).toEqual(["risotto"]);
  });

  it("returns all dishes when pageSize equals the menu length", () => {
    expect(pageOf(dishes, 1, dishes.length)).toEqual(dishes);
  });

  it("returns all dishes when pageSize exceeds the menu length", () => {
    expect(pageOf(dishes, 1, 50)).toEqual(dishes);
  });

  it("returns an empty array for an empty menu", () => {
    expect(pageOf([], 1, 5)).toEqual([]);
  });

  it("covers every dish exactly once, in order, across pages", () => {
    const pages = [1, 2, 3].map((page) => pageOf(dishes, page, 3));
    expect(pages.flat()).toEqual(dishes);
  });

  it("does not modify the input array", () => {
    const input = [...dishes];
    pageOf(input, 2, 3);
    expect(input).toEqual(dishes);
  });

  it("keeps the same object references", () => {
    const soup = { name: "soup" };
    const salad = { name: "salad" };
    const result = pageOf([soup, salad], 2, 1);
    expect(result).toHaveLength(1);
    expect(result[0]).toBe(salad);
  });
});
