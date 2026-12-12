import { describe, it, expect } from "vitest";
import { pageOf } from "subject";

describe("pageOf", () => {
  const dishes = ["soup", "salad", "pasta", "risotto", "steak", "cake", "sorbet"];

  it("returns the first pageSize dishes for page 1", () => {
    expect(pageOf(dishes, 1, 3)).toEqual(["soup", "salad", "pasta"]);
  });

  it("returns the next group of dishes for a middle page", () => {
    expect(pageOf(dishes, 2, 3)).toEqual(["risotto", "steak", "cake"]);
  });

  it("returns only the remaining dishes on a partial last page", () => {
    expect(pageOf(dishes, 3, 3)).toEqual(["sorbet"]);
  });

  it("returns a full last page when the dishes divide evenly", () => {
    expect(pageOf(["a", "b", "c", "d"], 2, 2)).toEqual(["c", "d"]);
  });

  it("returns an empty array for the page just after an exactly full last page", () => {
    expect(pageOf(["a", "b", "c", "d"], 3, 2)).toEqual([]);
  });

  it("returns an empty array for a page far past the end", () => {
    expect(pageOf(dishes, 100, 3)).toEqual([]);
  });

  it("returns one dish per page when pageSize is 1", () => {
    expect(pageOf(dishes, 1, 1)).toEqual(["soup"]);
    expect(pageOf(dishes, 7, 1)).toEqual(["sorbet"]);
    expect(pageOf(dishes, 8, 1)).toEqual([]);
  });

  it("returns every dish when pageSize equals the menu length", () => {
    expect(pageOf(dishes, 1, dishes.length)).toEqual(dishes);
  });

  it("returns every dish when pageSize exceeds the menu length", () => {
    expect(pageOf(dishes, 1, 50)).toEqual(dishes);
    expect(pageOf(dishes, 2, 50)).toEqual([]);
  });

  it("returns an empty array for an empty menu", () => {
    expect(pageOf([], 1, 5)).toEqual([]);
  });

  it("covers every dish exactly once, in order, across consecutive pages", () => {
    const pages = [1, 2, 3].flatMap((page) => pageOf(dishes, page, 3));

    expect(pages).toEqual(dishes);
  });

  it("does not modify the input array", () => {
    const input = [...dishes];

    pageOf(input, 2, 3);

    expect(input).toEqual(dishes);
  });

  it("returns a new array even when the page holds every dish", () => {
    const result = pageOf(dishes, 1, dishes.length);

    expect(result).not.toBe(dishes);
  });

  it("returns the same dish objects rather than copies", () => {
    const soup = { name: "soup" };
    const salad = { name: "salad" };

    const result = pageOf([soup, salad], 2, 1);

    expect(result).toHaveLength(1);
    expect(result[0]).toBe(salad);
  });
});
