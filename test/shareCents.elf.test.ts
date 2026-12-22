import { describe, expect, it } from "vitest";
import { shareCents } from "../src/share.js";

describe("shareCents", () => {
  it("splits an evenly divisible total into equal parts", () => {
    expect(shareCents(900, 3)).toEqual([300, 300, 300]);
  });

  it("gives the remainder to the first people, one cent each", () => {
    expect(shareCents(1000, 3)).toEqual([334, 333, 333]);
    expect(shareCents(11, 4)).toEqual([3, 3, 3, 2]);
  });

  it("gives the whole total to a single person", () => {
    expect(shareCents(1234, 1)).toEqual([1234]);
  });

  it("handles fewer cents than people", () => {
    expect(shareCents(2, 5)).toEqual([1, 1, 0, 0, 0]);
  });

  it("splits a zero total into zeros", () => {
    expect(shareCents(0, 3)).toEqual([0, 0, 0]);
  });

  it("rejects a negative, fractional or non-finite total", () => {
    for (const total of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => shareCents(total, 2)).toThrow(RangeError);
      expect(() => shareCents(total, 2)).toThrow("totalCents must be a non-negative integer");
    }
  });

  it("rejects a zero, negative, fractional or non-finite number of people", () => {
    for (const people of [0, -1, 2.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => shareCents(100, people)).toThrow(RangeError);
      expect(() => shareCents(100, people)).toThrow("people must be a positive integer");
    }
  });
});
