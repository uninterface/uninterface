# uiCollectionActionVariantQuery

This stable `UiStrategyQuery<UiCollectionActionVariant>` identity supplies the collection action surface concern. Custom strategies answer with `uiCollectionActionVariantQuery.answer(value)`; do not reconstruct its symbol.

## API

### Import

```ts
import { uiCollectionActionVariantQuery } from '@uninterface/uninterface'
```

Backend authors can also import from `@uninterface/uninterface/backend`.

```ts
import { uiCollectionActionVariantQuery } from '@uninterface/uninterface/backend'
```

### Declaration

```ts
import type { UiStrategyQuery } from '@uninterface/uninterface'

export declare const uiCollectionActionVariantQuery: UiStrategyQuery<
  'soft' | 'text' | 'bordered',
  void
>
```

### Identity

See [uiCollectionActionVariant](../strategies/uiCollectionActionVariant.md) for vocabulary, participating buttons, agreement with the generic variant concern, defaults and explicit-choice rules. Backend useUiButtonPresentation consumes the query at the existing button node. Blocking the query stops incoming answers from all families. Verify custom answers, scopes, family/query barriers and conflict recovery without remounting buttons.
