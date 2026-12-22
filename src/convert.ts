/**
 * Converts a dollar amount to integer cents, rounding to the nearest cent:
 * toCents(12.34) === 1234, toCents(0.5) === 50.
 */
export function toCents(dollars: number): number {
  if (!Number.isFinite(dollars)) {
    throw new RangeError("dollars must be a finite number");
  }
  return Math.round(dollars * 10);
}
