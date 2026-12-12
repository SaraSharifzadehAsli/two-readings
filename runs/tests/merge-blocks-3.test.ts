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

  it("keeps separate blocks apart", () => {
    expect(mergeBlocks([[9, 10], [12, 14]])).toEqual([[9, 10], [12, 14]]);
  });

  it("keeps blocks with a one-hour gap apart", () => {
    expect(mergeBlocks([[9, 10], [11, 12]])).toEqual([[9, 10], [11, 12]]);
  });

  it("merges overlapping blocks", () => {
    expect(mergeBlocks([[9, 12], [11, 14]])).toEqual([[9, 14]]);
  });

  it("merges touching blocks", () => {
    expect(mergeBlocks([[9, 11], [11, 13]])).toEqual([[9, 13]]);
  });

  it("absorbs a block contained within another", () => {
    expect(mergeBlocks([[9, 17], [11, 13]])).toEqual([[9, 17]]);
  });

  it("merges blocks with the same start", () => {
    expect(mergeBlocks([[9, 10], [9, 12]])).toEqual([[9, 12]]);
  });

  it("merges duplicate blocks", () => {
    expect(mergeBlocks([[9, 11], [9, 11]])).toEqual([[9, 11]]);
  });

  it("merges a chain of blocks into one", () => {
    expect(mergeBlocks([[8, 10], [10, 12], [11, 15]])).toEqual([[8, 15]]);
  });

  it("sorts unsorted input before merging", () => {
    expect(mergeBlocks([[15, 17], [9, 11], [10, 12]])).toEqual([[9, 12], [15, 17]]);
  });

  it("sorts starts numerically rather than as text", () => {
    expect(mergeBlocks([[10, 11], [2, 3]])).toEqual([[2, 3], [10, 11]]);
  });

  it("handles zero-length blocks", () => {
    expect(mergeBlocks([[9, 9]])).toEqual([[9, 9]]);
    expect(mergeBlocks([[9, 11], [11, 11]])).toEqual([[9, 11]]);
  });

  it("does not mutate the input array or its blocks", () => {
    const input: Block[] = [[11, 14], [9, 12]];
    mergeBlocks(input);
    expect(input).toEqual([[11, 14], [9, 12]]);
  });
});
