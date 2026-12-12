import { describe, it, expect } from "vitest";
import { prepMinutes } from "subject";

describe("prepMinutes", () => {
  it("returns the dish's preparation time for a single item", () => {
    expect(prepMinutes([{ prep: 10, qty: 1 }])).toBe(10);
  });

  it("adds 2 minutes for each additional quantity of one dish", () => {
    expect(prepMinutes([{ prep: 10, qty: 4 }])).toBe(16);
  });

  it("counts every item after the first as extra, across different dishes", () => {
    expect(
      prepMinutes([
        { prep: 10, qty: 1 },
        { prep: 5, qty: 1 },
      ]),
    ).toBe(12);
  });

  it("combines the longest time with the total quantity of all lines", () => {
    expect(
      prepMinutes([
        { prep: 8, qty: 2 },
        { prep: 15, qty: 3 },
        { prep: 4, qty: 1 },
      ]),
    ).toBe(25);
  });

  it.each([
    [20, 5, 5],
    [5, 20, 5],
    [5, 5, 20],
  ])("finds the longest time in any position (%i, %i, %i)", (a, b, c) => {
    const lines = [a, b, c].map((prep) => ({ prep, qty: 1 }));
    expect(prepMinutes(lines)).toBe(24);
  });

  it("counts the longest time once when several dishes share it", () => {
    expect(
      prepMinutes([
        { prep: 12, qty: 1 },
        { prep: 12, qty: 1 },
      ]),
    ).toBe(14);
  });

  it("does not modify the input", () => {
    const lines = [
      { prep: 5, qty: 2 },
      { prep: 9, qty: 1 },
    ];
    const original = structuredClone(lines);
    prepMinutes(lines);
    expect(lines).toEqual(original);
  });
});
