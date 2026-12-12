import { describe, it, expect } from "vitest";
import { matches } from "subject";

describe("matches", () => {
  it("matches the documented example", () => {
    expect(matches("Pizza Margherita", "pizza")).toBe(true);
  });

  it.each([
    ["pizza margherita", "PIZZA"],
    ["PIZZA MARGHERITA", "margherita"],
    ["Pizza Margherita", "mArGhErItA"],
  ])("ignores case: %j contains %j", (dishName, query) => {
    expect(matches(dishName, query)).toBe(true);
  });

  it.each([
    ["at the start", "Piz"],
    ["in the middle", "za Mar"],
    ["at the end", "rita"],
    ["as the whole name", "Pizza Margherita"],
  ])("finds text %s", (_position, query) => {
    expect(matches("Pizza Margherita", query)).toBe(true);
  });

  it("returns false when the text is not in the name", () => {
    expect(matches("Pizza Margherita", "pasta")).toBe(false);
  });

  it("returns false when the query is longer than the name", () => {
    expect(matches("Pizza", "Pizza Margherita")).toBe(false);
  });

  it("requires the characters to be contiguous", () => {
    expect(matches("Pizza Margherita", "PizzaMargherita")).toBe(false);
  });

  it("does not trim whitespace from the query", () => {
    expect(matches("Pizza", " pizza ")).toBe(false);
  });

  it("matches any name with an empty query", () => {
    expect(matches("Pizza Margherita", "")).toBe(true);
    expect(matches("", "")).toBe(true);
  });

  it("does not match a non-empty query against an empty name", () => {
    expect(matches("", "pizza")).toBe(false);
  });

  it("ignores case for accented letters", () => {
    expect(matches("Crème Brûlée", "CRÈME BRÛLÉE")).toBe(true);
  });

  it("treats accented and unaccented letters as different", () => {
    expect(matches("Crème Brûlée", "creme")).toBe(false);
  });

  it("treats regex characters as plain text", () => {
    expect(matches("Mac (and) Cheese", "(and)")).toBe(true);
    expect(matches("Pizza", ".*")).toBe(false);
  });
});
