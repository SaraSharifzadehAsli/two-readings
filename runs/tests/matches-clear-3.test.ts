import { describe, it, expect } from "vitest";
import { matches } from "subject";

describe("matches", () => {
  it("matches the documented example", () => {
    expect(matches("Pizza Margherita", "pizza")).toBe(true);
  });

  it.each([
    ["pizza margherita", "PIZZA"],
    ["PIZZA MARGHERITA", "pizza"],
    ["Pizza Margherita", "mArGhErItA"],
  ])("ignores case: %j contains %j", (dishName, query) => {
    expect(matches(dishName, query)).toBe(true);
  });

  it.each([
    ["at the start", "Pizza"],
    ["in the middle", "za Mar"],
    ["at the end", "rita"],
    ["as the whole name", "Pizza Margherita"],
  ])("finds text %s", (_position, query) => {
    expect(matches("Pizza Margherita", query)).toBe(true);
  });

  it("returns false when the text is absent", () => {
    expect(matches("Pizza Margherita", "pasta")).toBe(false);
  });

  it("returns false when the characters are not contiguous", () => {
    expect(matches("Pizza Margherita", "Pizza rita")).toBe(false);
  });

  it("returns false when the query is longer than the dish name", () => {
    expect(matches("Pizza", "Pizza Margherita")).toBe(false);
  });

  it("does not treat the arguments as interchangeable", () => {
    expect(matches("pizza", "Pizza Margherita")).toBe(false);
  });

  it("treats spaces in the query as significant", () => {
    expect(matches("Pizza Margherita", "pizzamargherita")).toBe(false);
    expect(matches("Pizza", "pizza ")).toBe(false);
  });

  it("treats special characters literally", () => {
    expect(matches("Mac & Cheese (Large)", "(large)")).toBe(true);
    expect(matches("Pizza", "p.zza")).toBe(false);
  });

  it("ignores case for accented letters", () => {
    expect(matches("Crème Brûlée", "CRÈME BRÛLÉE")).toBe(true);
  });

  it("matches any dish name with an empty query", () => {
    expect(matches("Pizza Margherita", "")).toBe(true);
    expect(matches("", "")).toBe(true);
  });

  it("returns false for an empty dish name and a non-empty query", () => {
    expect(matches("", "pizza")).toBe(false);
  });
});
