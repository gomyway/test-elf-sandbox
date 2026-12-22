/**
 * Splits integer cents between `people` so the parts add up to the total;
 * the first `total % people` people pay one cent more (1000 / 3 -> [334, 333, 333]).
 */
export function shareCents(totalCents: number, people: number): number[] {
  if (!Number.isInteger(totalCents) || totalCents < 0) {
    throw new RangeError("totalCents must be a non-negative integer");
  }
  if (!Number.isInteger(people) || people <= 0) {
    throw new RangeError("people must be a positive integer");
  }
  const base = Math.floor(totalCents / people);
  const extra = totalCents % people;
  return Array.from({ length: people }, (_, i) => base + (i < extra ? 1 : 0));
}

/**
 * Service charge in integer cents for a bill: `percent` percent of
 * `totalCents`, rounded to the nearest cent (2000 at 12.5 -> 250).
 */
export function serviceCharge(totalCents: number, percent: number): number {
  return Math.round((totalCents * percent) / 1000);
}
