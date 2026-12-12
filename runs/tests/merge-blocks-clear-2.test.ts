import { describe, it, expect } from "vitest";
import { mergeBlocks } from "subject";

type Blocks = [number, number][];

describe("mergeBlocks", () => {
  it("returns an empty array for no blocks", () => {
    expect(mergeBlocks([])).toEqual([]);
  });

  it("returns a single block unchanged", () => {
    expect(mergeBlocks([[1, 3]])).toEqual([[1, 3]]);
  });

  it("merges overlapping blocks", () => {
    expect(mergeBlocks([[1, 4], [2, 6]])).toEqual([[1, 6]]);
  });

  it("merges blocks that touch", () => {
    expect(mergeBlocks([[1, 3], [3, 5]])).toEqual([[1, 5]]);
  });

  it("keeps blocks separated by a gap", () => {
    expect(mergeBlocks([[1, 3], [4, 5]])).toEqual([[1, 3], [4, 5]]);
  });

  it("keeps the outer end when one block contains another", () => {
    expect(mergeBlocks([[1, 10], [3, 5]])).toEqual([[1, 10]]);
  });

  it("merges blocks with the same start", () => {
    expect(mergeBlocks([[1, 3], [1, 7]])).toEqual([[1, 7]]);
    expect(mergeBlocks([[1, 7], [1, 3]])).toEqual([[1, 7]]);
  });

  it("merges duplicate blocks", () => {
    expect(mergeBlocks([[2, 4], [2, 4]])).toEqual([[2, 4]]);
  });

  it("merges a chain of blocks into one", () => {
    expect(mergeBlocks([[1, 3], [2, 5], [5, 8]])).toEqual([[1, 8]]);
  });

  it("returns results sorted by start for unsorted input", () => {
    expect(mergeBlocks([[10, 12], [1, 2], [5, 7], [6, 9]])).toEqual([
      [1, 2],
      [5, 9],
      [10, 12],
    ]);
  });

  it("sorts starts numerically rather than as strings", () => {
    expect(mergeBlocks([[10, 11], [2, 3]])).toEqual([[2, 3], [10, 11]]);
  });

  it("handles zero-length blocks", () => {
    expect(mergeBlocks([[2, 2]])).toEqual([[2, 2]]);
    expect(mergeBlocks([[1, 2], [2, 2], [2, 4]])).toEqual([[1, 4]]);
    expect(mergeBlocks([[1, 2], [3, 3]])).toEqual([[1, 2], [3, 3]]);
  });

  it("does not mutate the input array or its blocks", () => {
    const input: Blocks = [[5, 8], [1, 3], [2, 6]];
    mergeBlocks(input);
    expect(input).toEqual([[5, 8], [1, 3], [2, 6]]);
  });
});
