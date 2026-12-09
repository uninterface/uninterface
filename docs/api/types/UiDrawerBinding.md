# UiDrawerBinding

Producer-independent read-only panel expansion binding: `{ target: 'drawer'; expanded: boolean; disabled: boolean; requestExpanded(expanded: boolean): void }`. Use reactive getters/state. Import from @uninterface/uninterface.

## API

### Import

```ts
import type { UiDrawerBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiDrawerBinding {
  readonly target: 'drawer'
  readonly expanded: boolean
  readonly disabled: boolean
  readonly requestExpanded: (expanded: boolean) => void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `'drawer'` | Read-only. Identifies the component contract served by this binding. |
| `expanded` | `boolean` | Read-only. Current expansion decision from the business owner. |
| `disabled` | `boolean` | Read-only. Blocks view-initiated expansion changes. |
| `requestExpanded` | `(expanded: boolean) => void` | Read-only. Request the supplied expansion state from the owner. |

## Usage

UiDrawer mode=panel or mode=docked reads live observations and delivers requests; the producer accepts/declines by changing/retaining state. Combine neither v-model:expanded nor its update listener with a binding. Local disabled can only tighten user availability; programmatic producer changes remain effective. createUiExpansionControl supplies stable bindings.drawer(key). Its disposed bindings become disabled/collapsed/inert to requests. This synchronous projection has no modal run, async pending-close protocol or dirty inference. Verify custom producers, denial, stable identity and disposal.

See [drawers and popovers](../../guides/drawers-and-popovers.md) for composition, ownership and evidence limits.
