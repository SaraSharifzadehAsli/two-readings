import { describe, it, expect } from "vitest";
import { matches } from "subject";

describe("matches", () => {
  it("returns true when the dish name equals the query", () => {
    expect(matches("Pad Thai", "Pad Thai")).toBe(true);
  });

  it.each([
    ["start", "Chicken"],
    ["middle", "ken Tikka Mas"],
    ["end", "Masala"],
  ])("finds a query at the %s of the dish name", (_position, query) => {
    expect(matches("Chicken Tikka Masala", query)).toBe(true);
  });

  it.each([
    ["Margherita Pizza", "pizza"],
    ["margherita pizza", "PIZZA"],
    ["MARGHERITA PIZZA", "Margherita"],
  ])("ignores case: %s contains %s", (dishName, query) => {
    expect(matches(dishName, query)).toBe(true);
  });

  it("returns false when the query is not in the dish name", () => {
    expect(matches("Caesar Salad", "soup")).toBe(false);
  });

  it("returns false when the query is longer than the dish name", () => {
    expect(matches("Pho", "Pho Bo")).toBe(false);
  });

  it("requires the query characters to be contiguous", () => {
    expect(matches("Fish and Chips", "Fish Chips")).toBe(false);
  });

  it("treats whitespace in the query as significant", () => {
    expect(matches("Ramen", "Ramen ")).toBe(false);
    expect(matches("Green Curry", "n C")).toBe(true);
  });

  it("returns true for an empty query", () => {
    expect(matches("Tacos", "")).toBe(true);
    expect(matches("", "")).toBe(true);
  });

  it("returns false for a non-empty query against an empty dish name", () => {
    expect(matches("", "taco")).toBe(false);
  });

  it("matches accented characters regardless of case", () => {
    expect(matches("Crème Brûlée", "CRÈME BRÛ")).toBe(true);
  });

  it("does not treat unaccented letters as accented ones", () => {
    expect(matches("Crème Brûlée", "creme brulee")).toBe(false);
  });

  it("treats regex characters literally", () => {
    expect(matches("Mac (and) Cheese", "(and)")).toBe(true);
    expect(matches("Pancakes", ".*")).toBe(false);
  });
});
