import { describe, it, expect } from "vitest";
import { mergeBlocks } from "subject";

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

  it("merges touching blocks", () => {
    expect(mergeBlocks([[1, 3], [3, 5]])).toEqual([[1, 5]]);
  });

  it("keeps blocks separated by a one-hour gap", () => {
    expect(mergeBlocks([[1, 3], [4, 5]])).toEqual([[1, 3], [4, 5]]);
  });

  it("absorbs a block contained in another", () => {
    expect(mergeBlocks([[1, 10], [3, 5]])).toEqual([[1, 10]]);
  });

  it("merges blocks sharing a start regardless of order", () => {
    expect(mergeBlocks([[1, 3], [1, 7]])).toEqual([[1, 7]]);
    expect(mergeBlocks([[1, 7], [1, 3]])).toEqual([[1, 7]]);
  });

  it("merges duplicate blocks", () => {
    expect(mergeBlocks([[2, 4], [2, 4]])).toEqual([[2, 4]]);
  });

  it("merges a chain of blocks into one", () => {
    expect(mergeBlocks([[1, 3], [2, 5], [5, 8]])).toEqual([[1, 8]]);
  });

  it("sorts unsorted input by numeric start", () => {
    expect(mergeBlocks([[10, 12], [2, 3], [6, 8]])).toEqual([
      [2, 3],
      [6, 8],
      [10, 12],
    ]);
  });

  it("merges unsorted overlapping blocks into separate groups", () => {
    expect(mergeBlocks([[9, 11], [1, 3], [10, 14], [2, 4]])).toEqual([
      [1, 4],
      [9, 14],
    ]);
  });

  it("handles zero-length blocks", () => {
    expect(mergeBlocks([[1, 3], [3, 3], [5, 5]])).toEqual([[1, 3], [5, 5]]);
  });

  it("does not reorder the input array", () => {
    const input: [number, number][] = [[5, 6], [1, 2]];
    mergeBlocks(input);
    expect(input).toEqual([[5, 6], [1, 2]]);
  });

  it("does not mutate the input blocks when merging", () => {
    const input: [number, number][] = [[1, 3], [2, 5]];
    mergeBlocks(input);
    expect(input).toEqual([[1, 3], [2, 5]]);
  });
});
