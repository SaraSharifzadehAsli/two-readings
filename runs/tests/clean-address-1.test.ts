import { describe, it, expect } from "vitest";
import { cleanAddress } from "subject";

describe("cleanAddress", () => {
  it("leaves an already clean address unchanged", () => {
    expect(cleanAddress("12 Main Street, Springfield")).toBe(
      "12 Main Street, Springfield",
    );
  });

  it("removes leading spaces", () => {
    expect(cleanAddress("   12 Main Street")).toBe("12 Main Street");
  });

  it("removes trailing spaces", () => {
    expect(cleanAddress("12 Main Street   ")).toBe("12 Main Street");
  });

  it("collapses repeated spaces between words", () => {
    expect(cleanAddress("12    Main     Street")).toBe("12 Main Street");
  });

  it("cleans leading, trailing and repeated spaces together", () => {
    expect(cleanAddress("  12   Main  Street,   Springfield  ")).toBe(
      "12 Main Street, Springfield",
    );
  });

  it("replaces tabs with a single space", () => {
    expect(cleanAddress("12\tMain\t\tStreet")).toBe("12 Main Street");
  });

  it("joins multi-line addresses into one line", () => {
    expect(cleanAddress("12 Main Street\nSpringfield\r\n12345")).toBe(
      "12 Main Street Springfield 12345",
    );
  });

  it("collapses non-breaking spaces", () => {
    expect(cleanAddress("\u00a012\u00a0\u00a0Main Street\u00a0")).toBe(
      "12 Main Street",
    );
  });

  it("returns an empty string for empty input", () => {
    expect(cleanAddress("")).toBe("");
  });

  it("returns an empty string for whitespace-only input", () => {
    expect(cleanAddress(" \t\n ")).toBe("");
  });

  it("preserves punctuation, casing and non-ASCII characters", () => {
    expect(cleanAddress("Flat 3/B, 7 rue de l'Église")).toBe(
      "Flat 3/B, 7 rue de l'Église",
    );
  });
});
