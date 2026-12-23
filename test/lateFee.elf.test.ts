import { describe, expect, it } from "vitest";
import { lateFee } from "../src/fees.js";

describe("lateFee", () => {
  it("adds the flat fee to the percentage of the overdue amount", () => {
    expect(lateFee(10000, 500, 2)).toBe(700);
    expect(lateFee(2000, 0, 10)).toBe(200);
  });

  it("supports fractional rates", () => {
    expect(lateFee(10000, 100, 1.5)).toBe(250);
  });

  it("rounds the percentage part to the nearest cent", () => {
    expect(lateFee(149, 0, 1)).toBe(1);
    expect(lateFee(151, 0, 1)).toBe(2);
    expect(lateFee(150, 0, 1)).toBe(2);
    expect(lateFee(149, 300, 1)).toBe(301);
  });

  it("returns only the flat fee when the rate is zero", () => {
    expect(lateFee(10000, 500, 0)).toBe(500);
  });

  it("charges the flat fee for the smallest overdue amount", () => {
    expect(lateFee(1, 500, 2)).toBe(500);
  });

  it("returns 0 when nothing is overdue", () => {
    expect(lateFee(0, 500, 2)).toBe(0);
  });

  it("returns 0 for a negative overdue amount", () => {
    expect(lateFee(-10000, 500, 2)).toBe(0);
  });
});
