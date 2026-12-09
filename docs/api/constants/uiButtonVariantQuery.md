# uiButtonVariantQuery

A shared `UiStrategyQuery<UiButtonVariant>` identity for [uiButtonVariant](../strategies/uiButtonVariant.md).

## API

### Import

```ts
import { uiButtonVariantQuery } from '@uninterface/uninterface'
```

Backend authors can also import from `@uninterface/uninterface/backend`.

```ts
import { uiButtonVariantQuery } from '@uninterface/uninterface/backend'
```

### Declaration

```ts
import type { UiButtonVariant, UiStrategyQuery } from '@uninterface/uninterface'

export declare const uiButtonVariantQuery: UiStrategyQuery<
  UiButtonVariant,
  void
>
```

### Identity

Custom strategies use `uiButtonVariantQuery.answer(value)` to answer the same concern. Button views query the identity at the existing logical node; the shared useUiButtonPresentation backend helper combines the answer with an explicit binding variant. Equal requested values agree; differing requests decline. An explicit UiButton.variant takes precedence over the regional answer.

Passing this identity to UiStrategy.block blocks incoming contributions from every family to this concern. Do not reconstruct an identity from its name. Verify custom answers, agreement/conflicts and blocking; see the [backend protocol](../backend/strategies.md#strategy-queries).
