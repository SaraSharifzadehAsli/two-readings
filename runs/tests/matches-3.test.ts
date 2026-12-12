import { describe, it, expect } from "vitest";
import { matches } from "subject";

describe("matches", () => {
  it("returns true when the dish name equals the query", () => {
    expect(matches("Pad Thai", "Pad Thai")).toBe(true);
  });

  it.each([
    ["at the start", "Chicken"],
    ["in the middle", "Tikka"],
    ["at the end", "Masala"],
    ["inside a word", "ick"],
    ["across a word boundary", "en Tik"],
  ])("finds a query %s", (_position, query) => {
    expect(matches("Chicken Tikka Masala", query)).toBe(true);
  });

  it.each([
    ["Margherita Pizza", "pizza"],
    ["margherita pizza", "PIZZA"],
    ["MARGHERITA PIZZA", "Margherita"],
    ["Margherita Pizza", "mArGhErItA"],
  ])("ignores case: %s contains %s", (dishName, query) => {
    expect(matches(dishName, query)).toBe(true);
  });

  it("ignores case for accented letters", () => {
    expect(matches("Crème Brûlée", "BRÛLÉE")).toBe(true);
  });

  it("returns false when the query is absent", () => {
    expect(matches("Caesar Salad", "soup")).toBe(false);
  });

  it("returns false when the query is longer than the dish name", () => {
    expect(matches("Soup", "Soup of the Day")).toBe(false);
  });

  it("returns false when the characters appear but not contiguously", () => {
    expect(matches("Caesar Salad", "csl")).toBe(false);
  });

  it("returns true for an empty query", () => {
    expect(matches("Ramen", "")).toBe(true);
  });

  it("returns true when both strings are empty", () => {
    expect(matches("", "")).toBe(true);
  });

  it("returns false for a non-empty query against an empty dish name", () => {
    expect(matches("", "ramen")).toBe(false);
  });

  it("does not trim whitespace from the query", () => {
    expect(matches("Ramen", " ramen ")).toBe(false);
  });

  it("treats regex characters as literal text", () => {
    expect(matches("Mac (and) Cheese", "(and)")).toBe(true);
    expect(matches("Ramen", "r.m")).toBe(false);
  });
});
