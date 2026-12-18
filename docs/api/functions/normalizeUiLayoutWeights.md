# normalizeUiLayoutWeights

Rescale a set of relative weights before calculating a proportional split.
[`UiLayout`](../components/UiLayout.md#space-division-and-ordering) handles ordinary
division automatically. Use this helper when your own calculation needs the
same numeric range, for example when previewing the proportions of a saved split.

## API

### Import

```ts
import { normalizeUiLayoutWeights } from '@uninterface/uninterface'
```

### Declaration

```ts
export declare function normalizeUiLayoutWeights(
  weights: readonly number[],
): number[]
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `weights` | `readonly number[]` | The positive finite weights sharing one remainder, in order. Omit intrinsic sizes and fixed pixel allocations. |

### Returns

| Return value | Meaning |
| --- | --- |
| `number[]` | A new array of the same length and order. The input stays unchanged. Empty input returns an empty array. |

Each entry must be a positive finite number. A zero, negative, missing or
nonfinite entry throws a `RangeError` identifying its zero-based index.

## Usage

The largest weight determines the scale for the entire array. When it is
between `1` and `4096` inclusive, the values stay unchanged. Otherwise the
function multiplies or divides every weight by the smallest power of two
that brings the largest into that range. Individual weights may stay below
one. The sum does not determine the scale.

```ts
normalizeUiLayoutWeights([3, 2, 1]) // [3, 2, 1]
normalizeUiLayoutWeights([0.25, 0.75]) // [0.5, 1.5]
normalizeUiLayoutWeights([0.2, 8192]) // [0.1, 4096]

const shares = normalizeUiLayoutWeights([2e40, 1e40])
const total = shares.reduce((sum, share) => sum + share, 0)
const fractions = shares.map((share) => share / total) // about [0.667, 0.333]
```

The result contains relative weights. Keep the original values for storage
and for detecting changes to a declared split. Binary scaling preserves ratios
within JavaScript number precision. At extreme differences in magnitude,
subnormal values can lose precision. A result that would underflow to zero
uses `Number.MIN_VALUE` so it remains a valid weight. A share can still occupy
zero visible pixels.

Backend authors can import the same function from
`@uninterface/uninterface/backend`. See [layout track sizing](../backend/layout.md#uilayoutviewbinding).
