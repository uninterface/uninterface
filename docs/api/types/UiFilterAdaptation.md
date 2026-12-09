# UiFilterAdaptation

`UiFilterAdaptation<E extends { readonly pattern: string }>` contains readonly name: string, pattern: E['pattern'], and view: (context: UiFilterViewContext<E>) => VNodeChild. Names are diagnostic; stable object identity governs strategy agreement. The view is an actual Vue render implementation and can return an SFC/component tree with independent interactions. It owns presentation, accessible controls and completion affordances, never another query/validation engine. Normal Vue tree identity rules apply across replacement. Verify custom rendering, native keyboard behavior, completion and lifecycle.

## API

### Import

```ts
import type { UiFilterAdaptation } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiFilterViewContext } from '@uninterface/uninterface'
import type { VNodeChild } from 'vue'

export interface UiFilterAdaptation<
  E extends {
    readonly pattern: string
  },
> {
  readonly name: string
  readonly pattern: E['pattern']
  readonly view: (context: UiFilterViewContext<E>) => VNodeChild
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `E` | Editor or editor binding used by the composition. Constrained to `{ readonly pattern: string }`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `name` | `string` | Read-only. Readable diagnostic name. The selected object supplies identity. |
| `pattern` | `E['pattern']` | Read-only. Editor pattern this presentation handles. |
| `view` | `(context:` [`UiFilterViewContext`](UiFilterViewContext.md)`<E>) => VNodeChild` | Read-only. Render the custom presentation with the supplied context. |

## Usage

See [built-in filters](../../guides/filter-patterns.md) and [filter adaptations](../../guides/filter-adaptations.md) for supported examples, ownership and observable checks.
