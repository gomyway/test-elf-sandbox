/**
 * Splits a bill of `totalCents` evenly between `people`. When the total does
 * not divide evenly, the first people pay one extra cent each, so the shares
 * always add up to the total.
 */
export function splitEvenly(totalCents: number, people: number): number[] {
  if (!Number.isInteger(totalCents) || totalCents < 0) {
    throw new RangeError("totalCents must be a non-negative integer");
  }
  if (!Number.isInteger(people) || people < 1) {
    throw new RangeError("people must be a positive integer");
  }
  const base = Math.floor(totalCents / people);
  const remainder = totalCents % people;
  const shares: number[] = [];
  for (let index = 0; index < people; index += 1) {
    shares.push(index < remainder ? base + 1 : base);
  }
  return shares;
}
