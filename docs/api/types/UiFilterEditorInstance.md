# UiFilterEditorInstance

`UiFilterEditorInstance<V>` is returned by createEditor.

## API

### Import

```ts
import type { UiFilterEditorInstance } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { Component } from 'vue'

export interface UiFilterEditorInstance<V> {
  readonly view: Component
  readonly dirty: boolean
  readonly validating: boolean
  validate(): Promise<
    | {
        valid: true
        value: V
      }
    | {
        valid: false
      }
  >
  replace(value: V): void
  dispose(): void
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `V` | Accepted criterion value. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `view` | `Component` | Read-only. Stable Vue component that renders the editor. |
| `dirty` | `boolean` | Read-only. Report whether the draft differs from the current baseline. |
| `validating` | `boolean` | Read-only. Report whether the draft is currently validating. |
| `validate` | `() => Promise<{ valid: true; value: V; } \| { valid: false; }>` | Validate the draft. A valid result carries the parsed criterion. |
| `replace` | `(value: V) => void` | Synchronize the editor to the supplied committed criterion. |
| `dispose` | `() => void` | Release editor-owned effects and pending work. |

## Usage

Members: stable readonly view: Vue Component; reactive readonly dirty and validating getters; validate(): Promise<{ valid: true; value: V } | { valid: false }>; replace(value: V): void; dispose(): void. Validation supplies feedback in the editor and returns the exact normalized criterion checked; raw draft format is opaque. replace resets draft and baseline without emitting changed. dispose releases custom observers/resources. The factory's owned effect scope also stops at disposal.

The view obtains operations/presentation through useUiCollectionFilter; its fields and domain-specific dependencies may be captured by the factory. Use existing codecs/controls when suitable. Custom validation must suppress obsolete feedback as well as cooperating with the outer commit generation guard. Unknown usage needs a fallback. There is no generic DOM focus method: each business view/backend input owns focus and invalid-field recovery.

Verify custom opaque drafts, external replacement, validation staleness and exactly-once disposal.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.
