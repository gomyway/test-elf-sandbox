import { describe, expect, it } from "vitest";
import { cappedDiscount } from "../src/discount.js";

describe("cappedDiscount", () => {
  it("applies the percentage discount when it is below the cap", () => {
    expect(cappedDiscount(10000, 10, 5000)).toBe(9000);
  });

  it("limits the discount to the cap", () => {
    expect(cappedDiscount(10000, 50, 2000)).toBe(8000);
  });

  it("gives the full discount when it equals the cap", () => {
    expect(cappedDiscount(10000, 20, 2000)).toBe(8000);
  });

  it("rounds the discount to the nearest cent", () => {
    expect(cappedDiscount(999, 10, 5000)).toBe(899);
    expect(cappedDiscount(994, 10, 5000)).toBe(895);
    expect(cappedDiscount(5, 50, 100)).toBe(2);
  });

  it("handles 0 and 100 percent", () => {
    expect(cappedDiscount(1234, 0, 5000)).toBe(1234);
    expect(cappedDiscount(1234, 100, 5000)).toBe(0);
  });

  it("returns zero for a zero amount", () => {
    expect(cappedDiscount(0, 50, 100)).toBe(0);
  });

  it("treats a zero or negative cap as no discount", () => {
    expect(cappedDiscount(1000, 50, 0)).toBe(1000);
    expect(cappedDiscount(1000, 50, -100)).toBe(1000);
  });

  it("rejects negative or non-finite amounts", () => {
    expect(() => cappedDiscount(-1, 10, 100)).toThrow(RangeError);
    expect(() => cappedDiscount(Number.NaN, 10, 100)).toThrow(RangeError);
    expect(() => cappedDiscount(Number.POSITIVE_INFINITY, 10, 100)).toThrow(RangeError);
  });

  it("rejects a percent outside 0 to 100", () => {
    expect(() => cappedDiscount(1000, -1, 100)).toThrow(RangeError);
    expect(() => cappedDiscount(1000, 101, 100)).toThrow(RangeError);
  });
});
