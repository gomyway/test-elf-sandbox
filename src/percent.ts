/** Returns `percent` percent of `cents`, rounded half up to whole cents. */
export function percentOf(cents: number, percent: number): number {
  if (!Number.isInteger(cents)) {
    throw new RangeError("cents must be an integer");
  }
  if (percent < 0 || percent > 100) {
    throw new RangeError("percent must be between 0 and 100");
  }
  return Math.round((cents * percent) / 100);
}
