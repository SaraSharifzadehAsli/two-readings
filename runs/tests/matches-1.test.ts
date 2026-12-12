import { describe, it, expect } from "vitest";
import { matches } from "subject";

describe("matches", () => {
  it("returns true when the query is at the start of the dish name", () => {
    expect(matches("Chicken Curry", "Chicken")).toBe(true);
  });

  it("returns true when the query is in the middle of the dish name", () => {
    expect(matches("Thai Green Curry", "Green")).toBe(true);
  });

  it("returns true when the query is at the end of the dish name", () => {
    expect(matches("Chicken Curry", "Curry")).toBe(true);
  });

  it("returns true when the query is part of a word", () => {
    expect(matches("Cheeseburger", "burg")).toBe(true);
  });

  it("returns true when the query equals the dish name", () => {
    expect(matches("Ramen", "Ramen")).toBe(true);
  });

  it("ignores case in the query", () => {
    expect(matches("pad thai", "PAD THAI")).toBe(true);
  });

  it("ignores case in the dish name", () => {
    expect(matches("PAD THAI", "pad thai")).toBe(true);
  });

  it("ignores case for accented letters", () => {
    expect(matches("Éclair", "éclair")).toBe(true);
  });

  it("returns false when the query is not in the dish name", () => {
    expect(matches("Chicken Curry", "Beef")).toBe(false);
  });

  it("returns false when the query is longer than the dish name", () => {
    expect(matches("Soup", "Soup of the Day")).toBe(false);
  });

  it("returns false when the words are in a different order", () => {
    expect(matches("Chicken Curry", "Curry Chicken")).toBe(false);
  });

  it("returns true for an empty query", () => {
    expect(matches("Ramen", "")).toBe(true);
  });

  it("returns false for an empty dish name with a non-empty query", () => {
    expect(matches("", "Ramen")).toBe(false);
  });

  it("treats whitespace in the query as significant", () => {
    expect(matches("Ramen", "Ramen ")).toBe(false);
  });
});
