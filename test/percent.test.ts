import { describe, expect, it } from "vitest";
import { percentOf } from "../src/percent.js";

describe("percentOf", () => {
  it("computes whole percentages", () => {
    expect(percentOf(10000, 15)).toBe(1500);
    expect(percentOf(999, 0)).toBe(0);
    expect(percentOf(999, 100)).toBe(999);
  });
  it("rounds half up to whole cents", () => {
    expect(percentOf(250, 1)).toBe(3);
    expect(percentOf(249, 1)).toBe(2);
  });
  it("rejects fractional cents and out-of-range percentages", () => {
    expect(() => percentOf(1.5, 10)).toThrow(RangeError);
    expect(() => percentOf(100, -1)).toThrow(RangeError);
    expect(() => percentOf(100, 101)).toThrow(RangeError);
  });
});
