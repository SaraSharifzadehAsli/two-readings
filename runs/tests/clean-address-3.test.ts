import { describe, it, expect } from "vitest";
import { cleanAddress } from "subject";

describe("cleanAddress", () => {
  it("leaves an already clean address unchanged", () => {
    expect(cleanAddress("12 Main Street, Springfield")).toBe("12 Main Street, Springfield");
  });

  it("removes leading spaces", () => {
    expect(cleanAddress("   12 Main Street")).toBe("12 Main Street");
  });

  it("removes trailing spaces", () => {
    expect(cleanAddress("12 Main Street   ")).toBe("12 Main Street");
  });

  it("collapses repeated spaces between words into one", () => {
    expect(cleanAddress("12    Main     Street")).toBe("12 Main Street");
  });

  it("cleans leading, trailing and repeated spaces together", () => {
    expect(cleanAddress("  12  Main  Street,   Springfield  ")).toBe("12 Main Street, Springfield");
  });

  it("returns an empty string for empty input", () => {
    expect(cleanAddress("")).toBe("");
  });

  it("returns an empty string for input with only spaces", () => {
    expect(cleanAddress("     ")).toBe("");
  });

  it("preserves punctuation, casing and non-ASCII characters", () => {
    expect(cleanAddress("Flat 3/B,  42 Königstraße #5")).toBe("Flat 3/B, 42 Königstraße #5");
  });
});
