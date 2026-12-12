import { describe, it, expect } from "vitest";
import { pageOf } from "subject";

describe("pageOf", () => {
  const dishes = ["soup", "salad", "pasta", "risotto", "steak", "cake", "sorbet"];

  it("returns the first pageSize dishes for page 1", () => {
    expect(pageOf(dishes, 1, 3)).toEqual(["soup", "salad", "pasta"]);
  });

  it("returns the next dishes for a middle page", () => {
    expect(pageOf(dishes, 2, 3)).toEqual(["risotto", "steak", "cake"]);
  });

  it("returns only the remaining dishes on a partial last page", () => {
    expect(pageOf(dishes, 3, 3)).toEqual(["sorbet"]);
  });

  it("returns a full last page when the menu divides evenly", () => {
    expect(pageOf(dishes.slice(0, 6), 2, 3)).toEqual(["risotto", "steak", "cake"]);
  });

  it("returns an empty array for the page just after an evenly divided menu", () => {
    expect(pageOf(dishes.slice(0, 6), 3, 3)).toEqual([]);
  });

  it("returns an empty array for a page far past the end", () => {
    expect(pageOf(dishes, 100, 3)).toEqual([]);
  });

  it("returns one dish per page when pageSize is 1", () => {
    expect(pageOf(dishes, 1, 1)).toEqual(["soup"]);
    expect(pageOf(dishes, 7, 1)).toEqual(["sorbet"]);
    expect(pageOf(dishes, 8, 1)).toEqual([]);
  });

  it("returns the whole menu when pageSize equals or exceeds its length", () => {
    expect(pageOf(dishes, 1, 7)).toEqual(dishes);
    expect(pageOf(dishes, 1, 50)).toEqual(dishes);
  });

  it("returns an empty array for an empty menu", () => {
    expect(pageOf([], 1, 3)).toEqual([]);
  });

  it("does not modify the input array", () => {
    const input = [...dishes];
    pageOf(input, 2, 3);
    expect(input).toEqual(dishes);
  });

  it("keeps the original object references", () => {
    const menu = [{ name: "soup" }, { name: "salad" }];
    expect(pageOf(menu, 2, 1)[0]).toBe(menu[1]);
  });
});
