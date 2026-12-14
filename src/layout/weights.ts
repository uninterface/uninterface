// Keep factors small enough for grid and resize arithmetic. The upper bound
// is our policy. A maximum of at least one also prevents partial filling in
// CSS Grid when all the flexible tracks together would total less than 1fr.
// https://www.w3.org/TR/css-grid-2/#fr-unit
const maxWeight = 4096

/** Apply the smallest common power-of-two adjustment to positive shares. */
export function normalizeUiLayoutWeights(weights: readonly number[]): number[] {
  if (!weights.length) return []
  let largest = 0
  for (const [index, weight] of weights.entries()) {
    if (!Number.isFinite(weight) || weight <= 0)
      throw new RangeError(
        `Layout weight at index ${index} must be a positive finite number.`,
      )
    largest = Math.max(largest, weight)
  }

  // Binary scaling preserves significant bits for normal results. Track a
  // divisor so even the smallest subnormal can scale up without an infinite
  // reciprocal. Exact comparisons also work immediately beside powers of two.
  // https://tc39.es/ecma262/#sec-ecmascript-language-types-number-type
  let divisor = 1
  while (largest < 1) {
    largest *= 2
    divisor /= 2
  }
  while (largest > maxWeight) {
    largest /= 2
    divisor *= 2
  }
  // A ratio beyond binary64 precision can underflow to zero. Keep the
  // smallest representable positive share valid for reuse in a layout.
  return weights.map((weight) => weight / divisor || Number.MIN_VALUE)
}

/** Keep intrinsic and measured tracks in place, outside the flexible set. */
export function normalizeDivisionWeights<T extends string>(
  division: readonly (number | T)[],
  fixed?: (index: number) => boolean,
) {
  const flexible = (value: number | T, index: number): value is number =>
    typeof value === 'number' && !fixed?.(index)
  const weights = normalizeUiLayoutWeights(division.filter(flexible))
  let next = 0
  return division.map((value, index) =>
    flexible(value, index) ? weights[next++] : value,
  )
}
