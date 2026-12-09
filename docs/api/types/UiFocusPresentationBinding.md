# UiFocusPresentationBinding

It describes presentation applied to an existing focus target.

## API

### Import

```ts
import type { UiFocusPresentationBinding } from '@uninterface/uninterface'
```

Backend authors can also import from `@uninterface/uninterface/backend`.

```ts
import type { UiFocusPresentationBinding } from '@uninterface/uninterface/backend'
```

### Declaration

```ts
export interface UiFocusPresentationBinding {
  readonly class: string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `class` | `string` | Read-only. Class hook for the resolved focus treatment. |

## Usage

Obtain it through [useUiFocusPresentation](../functions/useUiFocusPresentation.md) and apply the complete object using Vue `v-bind`. The class is opaque backend-owned presentation, not a public styling-class name to select or reconstruct. Vue merges it with other classes on the same element.

It carries no focusability, roles, ARIA state, listeners, availability or lifetime. The consumer supplies these when appropriate. The selected backend exports a stable immutable binding from `./focus` and supplies its CSS. No exact outline, color, radius or dimensions are promised by this interface. A custom component receiving the binding must forward it to the actual focus target.

Verify that the binding does not alter native semantics or tab order, that keyboard focus is visible, that child controls retain their own treatment, and that theme modes and forced-colors work. See the [focus-presentation guide](../../guides/focus-presentation.md) for ownership, supported examples and limitations.
