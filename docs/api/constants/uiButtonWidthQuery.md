# uiButtonWidthQuery

Shared UiStrategyQuery<'content' | 'full'> identity for [uiButtonWidth](../strategies/uiButtonWidth.md).

## API

### Import

```ts
import { uiButtonWidthQuery } from '@uninterface/uninterface'
```

Backend authors can also import from `@uninterface/uninterface/backend`.

```ts
import { uiButtonWidthQuery } from '@uninterface/uninterface/backend'
```

### Declaration

```ts
import type { UiStrategyQuery } from '@uninterface/uninterface'

export declare const uiButtonWidthQuery: UiStrategyQuery<
  'content' | 'full',
  void
>
```

### Identity

Custom strategies answer with uiButtonWidthQuery.answer(value). Equal supported values agree; differing values leave the backend default. UiStrategy.block with this query blocks all incoming answers to this concern, including custom families. Blocking uiButtonWidth blocks only that factory's family.

In backend views, call `useUiButtonPresentation(props)` or `useUiToggleButtonPresentation(props)` during setup. Call the returned `width()` function during render to read the current width preference. For both helpers, `width()` returns `undefined` for icon-only buttons, members of [`UiButtonGroup`](../components/UiButtonGroup.md) and actions whose parent input frame owns their surface.

See [scope and resolution](../strategies/uiButtonWidth.md#scope-and-resolution) for eligibility and fallback rules. Verify scope, agreement and conflicts, query barriers and reactive selection against the [backend width contract](../backend/controls.md#button-width-strategy).
