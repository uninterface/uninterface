# UiFilterSelection

`UiFilterSelection<E extends { readonly pattern: string }>` is UiFilterAdaptation<E> or `(context: UiFilterViewContext<E>) => UiFilterAdaptation<E> | undefined`. Reactive selectors are pure and synchronous. Undefined abstains; disagreement/no answer restores pattern defaults. Stable selected objects, not names or selector function identity, determine agreement. Avoid creating fresh adaptation objects per call. Verify typed patterns, live dependencies, context changes, blocks and conflict/default behavior.

## API

### Import

```ts
import type { UiFilterSelection } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFilterAdaptation,
  UiFilterViewContext,
} from '@uninterface/uninterface'

export type UiFilterSelection<
  E extends {
    readonly pattern: string
  },
> =
  | UiFilterAdaptation<E>
  | ((context: UiFilterViewContext<E>) => UiFilterAdaptation<E> | undefined)
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `E` | Editor or editor binding used by the composition. Constrained to `{ readonly pattern: string }`. |

### Variants

Supply a stable adaptation or a synchronous selector that returns it from the current filter context. See [`UiFilterAdaptation`](UiFilterAdaptation.md) for the object fields.

## Usage

See [built-in filters](../../guides/filter-patterns.md) and [filter adaptations](../../guides/filter-adaptations.md) for supported examples, ownership and observable checks.

See [`UiFilterAdaptation`](UiFilterAdaptation.md) for the fields of the object variant.
