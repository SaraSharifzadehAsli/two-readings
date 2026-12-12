import { describe, it, expect } from "vitest";
import { matches } from "subject";

describe("matches", () => {
  it("matches the documented example", () => {
    expect(matches("Pizza Margherita", "pizza")).toBe(true);
  });

  it("ignores case in the query", () => {
    expect(matches("Pizza Margherita", "MARGHERITA")).toBe(true);
    expect(matches("Pizza Margherita", "mArGhErItA")).toBe(true);
  });

  it("ignores case in the dish name", () => {
    expect(matches("PIZZA MARGHERITA", "pizza")).toBe(true);
  });

  it("matches text in the middle of the name", () => {
    expect(matches("Pizza Margherita", "za Mar")).toBe(true);
  });

  it("matches text at the end of the name", () => {
    expect(matches("Pizza Margherita", "rita")).toBe(true);
  });

  it("matches when the query equals the whole name", () => {
    expect(matches("Pizza Margherita", "pizza margherita")).toBe(true);
  });

  it("returns false when the text is not in the name", () => {
    expect(matches("Pizza Margherita", "pasta")).toBe(false);
  });

  it("returns false when the query is longer than the name", () => {
    expect(matches("Pizza", "Pizza Margherita")).toBe(false);
  });

  it("requires the characters to be contiguous", () => {
    expect(matches("Pizza Margherita", "pizzamargherita")).toBe(false);
  });

  it("matches any name with an empty query", () => {
    expect(matches("Pizza Margherita", "")).toBe(true);
    expect(matches("", "")).toBe(true);
  });

  it("returns false for a non-empty query against an empty name", () => {
    expect(matches("", "pizza")).toBe(false);
  });

  it("ignores case for accented letters", () => {
    expect(matches("Crème Brûlée", "BRÛLÉE")).toBe(true);
  });
});
