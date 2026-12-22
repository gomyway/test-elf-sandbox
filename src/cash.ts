/**
 * Rounds integer cents to the nearest multiple of `step` cents for cash
 * payment (e.g. step 5: 1232 -> 1230, 1233 -> 1235). Halves round up.
 * Negative amounts round symmetrically (-1233 -> -1235).
 */
export function roundForCash(cents: number, step = 5): number {
  if (!Number.isInteger(cents)) {
    throw new RangeError("cents must be an integer");
  }
  if (!Number.isInteger(step) || step <= 0) {
    throw new RangeError("step must be a positive integer");
  }
  const sign = cents < 0 ? -1 : 1;
  const abs = Math.abs(cents);
  const down = abs - (abs % step);
  const rounded = abs % step * 2 >= step ? down + step : down;
  return sign * rounded || 0;
}
