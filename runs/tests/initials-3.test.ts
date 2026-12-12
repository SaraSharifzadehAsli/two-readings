import { describe, expect, it } from "vitest";
import { initials } from "subject";

describe("initials", () => {
  it("returns the first letter of each word", () => {
    expect(initials("Chicken Tikka Masala")).toBe("CTM");
  });

  it("upper-cases lower-case initials", () => {
    expect(initials("pad thai")).toBe("PT");
  });

  it("changes only the initials of mixed-case words", () => {
    expect(initials("mcMuffin dELUXE")).toBe("MD");
  });

  it("handles a single word", () => {
    expect(initials("risotto")).toBe("R");
  });

  it("returns an empty string for an empty name", () => {
    expect(initials("")).toBe("");
  });

  it("returns an empty string for a whitespace-only name", () => {
    expect(initials(" \t\n ")).toBe("");
  });

  it("ignores leading, trailing and repeated whitespace", () => {
    expect(initials("  fish   and  chips  ")).toBe("FAC");
  });

  it("splits on tabs and newlines", () => {
    expect(initials("green\tcurry\nrice")).toBe("GCR");
  });

  it("upper-cases accented initials", () => {
    expect(initials("éclair à la crème")).toBe("ÉÀLC");
  });

  it("treats a hyphenated name as one word", () => {
    expect(initials("stir-fried noodles")).toBe("SN");
  });
});
