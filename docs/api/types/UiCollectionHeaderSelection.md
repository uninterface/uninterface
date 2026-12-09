# UiCollectionHeaderSelection

A stable adaptation object or a pure synchronous contextual selector. Undefined abstains. Reactive reads are tracked; selected objects agree by identity, not name or selector-function identity. No registration or string catalog is involved. Avoid allocating adaptations inside the selector. Core restores responsive defaults on no answer/disagreement. Verify reactive conditions and scoped agreement using [uiCollectionHeaderPresentation](../strategies/uiCollectionHeaderPresentation.md).

## API

### Import

```ts
import type { UiCollectionHeaderSelection } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCollectionHeaderAdaptation,
  UiCollectionHeaderContext,
} from '@uninterface/uninterface'

export type UiCollectionHeaderSelection =
  | UiCollectionHeaderAdaptation
  | ((
      context: UiCollectionHeaderContext,
    ) => UiCollectionHeaderAdaptation | undefined)
```

### Variants

Supply a stable adaptation or a synchronous selector that returns it from the current header context. See [`UiCollectionHeaderAdaptation`](UiCollectionHeaderAdaptation.md) for the object fields.

## Usage

See [`UiCollectionHeaderAdaptation`](UiCollectionHeaderAdaptation.md) for the fields of the object variant.
