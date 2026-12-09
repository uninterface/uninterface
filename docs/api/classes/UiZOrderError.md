# UiZOrderError

Reports a failure to declare, resolve or realize stacking.
Applications normally inspect errors reported by the stacking system.

## API

### Import

```ts
import { UiZOrderError } from '@uninterface/uninterface'
```

### Declaration

```ts
export declare class UiZOrderError extends Error {
  readonly code:
    | 'declaration'
    | 'domain'
    | 'parent'
    | 'scope'
    | 'cycle'
    | 'budget'
    | 'realization'
    | 'disposed'
  readonly sources: readonly string[]
  constructor(code: UiZOrderError['code'], message: string, sources?: readonly string[])
}
```

### Constructor

| Parameter | Type | Meaning |
| --- | --- | --- |
| `code` | [`UiZOrderError`](UiZOrderError.md)`['code']` | Required. Category of the stacking failure. |
| `message` | `string` | Required. Diagnostic detail. |
| `sources` | `readonly string[]` | Optional. Declaration locations or labels involved in the failure. Defaults to an empty array. |

### Properties

| Property | Type | Meaning |
| --- | --- | --- |
| `code` | `'declaration' \| 'domain' \| 'parent' \| 'scope' \| 'cycle' \| 'budget' \| 'realization' \| 'disposed'` | Read-only. Category reported by the stacking system. See the [stacking rules](../../contracts/dynamic-z-order.md). |
| `sources` | `readonly string[]` | Read-only. Known declaration locations or labels for this failure. The array is empty when none are supplied. |

### Inherited behavior

The class extends `Error` and sets `name` to `'UiZOrderError'`. Its `message` begins with
`Uninterface z-order:` and includes any supplied source labels. Inspect `code`, `sources`,
and the inherited diagnostic information when handling it. [Dynamic stacking guide](../../guides/dynamic-z-order.md)

## Ownership and verification

Core reports invalid logical updates and retains the previous valid allocation. Actual removal
still takes effect. Check that an invalid update reports its category and known sources while
preserving existing logical order.
