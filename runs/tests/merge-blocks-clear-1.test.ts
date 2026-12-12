import { describe, it, expect } from "vitest";
import { mergeBlocks } from "subject";

type Block = [number, number];

describe("mergeBlocks", () => {
  it("returns an empty array for no blocks", () => {
    expect(mergeBlocks([])).toEqual([]);
  });

  it("returns a single block unchanged", () => {
    expect(mergeBlocks([[9, 11]])).toEqual([[9, 11]]);
  });

  it("merges overlapping blocks", () => {
    expect(mergeBlocks([[1, 4], [2, 6]])).toEqual([[1, 6]]);
  });

  it("merges blocks that touch", () => {
    expect(mergeBlocks([[1, 3], [3, 5]])).toEqual([[1, 5]]);
  });

  it("keeps blocks separated by a one-hour gap", () => {
    expect(mergeBlocks([[1, 3], [4, 5]])).toEqual([[1, 3], [4, 5]]);
  });

  it("keeps the outer end when one block contains another", () => {
    expect(mergeBlocks([[1, 10], [3, 5]])).toEqual([[1, 10]]);
  });

  it("merges blocks with the same start", () => {
    expect(mergeBlocks([[2, 4], [2, 7]])).toEqual([[2, 7]]);
    expect(mergeBlocks([[2, 7], [2, 4]])).toEqual([[2, 7]]);
  });

  it("collapses identical blocks", () => {
    expect(mergeBlocks([[2, 4], [2, 4]])).toEqual([[2, 4]]);
  });

  it("merges a chain of blocks into one", () => {
    expect(mergeBlocks([[1, 3], [2, 5], [5, 8]])).toEqual([[1, 8]]);
  });

  it("returns merged blocks sorted by start", () => {
    expect(mergeBlocks([[14, 16], [1, 2], [8, 10], [9, 12]])).toEqual([
      [1, 2],
      [8, 12],
      [14, 16],
    ]);
  });

  it("sorts starts numerically rather than as text", () => {
    expect(mergeBlocks([[10, 11], [2, 3]])).toEqual([[2, 3], [10, 11]]);
  });

  it("handles zero-length blocks", () => {
    expect(mergeBlocks([[3, 3]])).toEqual([[3, 3]]);
    expect(mergeBlocks([[1, 3], [3, 3]])).toEqual([[1, 3]]);
    expect(mergeBlocks([[5, 5], [1, 3]])).toEqual([[1, 3], [5, 5]]);
  });

  it("does not mutate the input array or its blocks", () => {
    const input: Block[] = [[5, 7], [1, 3], [2, 6]];

    mergeBlocks(input);

    expect(input).toEqual([[5, 7], [1, 3], [2, 6]]);
  });
});
