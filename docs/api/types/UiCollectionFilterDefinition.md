# UiCollectionFilterDefinition

`UiCollectionFilterDefinition<F, V>` is an open business definition: F is the whole collection filter object; V is this filter's normalized criterion.

## API

### Import

```ts
import type { UiCollectionFilterDefinition } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFilterEditingPolicy,
  UiFilterEditorContext,
  UiFilterEditorInstance,
  UiFilterSummary,
} from '@uninterface/uninterface'

export interface UiCollectionFilterDefinition<F, V> {
  readonly key: string
  label(): string
  readonly fieldKeys?: readonly string[]
  read(filters: Readonly<F>): V
  write(filters: Readonly<F>, value: V): F
  equals(a: V, b: V): boolean
  isActive(value: V): boolean
  clear?(filters: Readonly<F>): F
  summarize(value: V): UiFilterSummary
  removeSummaryItem?(filters: Readonly<F>, key: string): F
  available?(): boolean
  disabled?(): boolean
  readonly editing: UiFilterEditingPolicy
  createEditor(context: UiFilterEditorContext<V>): UiFilterEditorInstance<V>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `F` | Business filter payload carried by the collection query. |
| `V` | Accepted criterion value. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Read-only. Stable identity used by hosts and filter actions. |
| `label` | `() => string` | Return the current accessible and visible filter label. |
| `fieldKeys` | `readonly string[]` | Optional. Read-only. Associate this filter with named query fields. |
| `read` | `(filters: Readonly<F>) => V` | Extract the criterion from the latest committed query. |
| `write` | `(filters: Readonly<F>, value: V) => F` | Return filters with this criterion updated. Preserve unrelated filters. |
| `equals` | `(a: V, b: V) => boolean` | Compare two criteria for meaningful changes. |
| `isActive` | `(value: V) => boolean` | Decide whether a committed criterion contributes to filtering. |
| `clear` | `(filters: Readonly<F>) => F` | Optional. Return filters with this criterion cleared. Supply it to support clearing. |
| `summarize` | `(value: V) =>` [`UiFilterSummary`](UiFilterSummary.md) | Describe the committed criterion for badges or a summary view. |
| `removeSummaryItem` | `(filters: Readonly<F>, key: string) => F` | Optional. Remove one summary contribution by its key. Supply it to support that action. |
| `available` | `() => boolean` | Optional. Return whether this filter should be offered. |
| `disabled` | `() => boolean` | Optional. Return whether this filter can currently be edited. |
| `editing` | [`UiFilterEditingPolicy`](UiFilterEditingPolicy.md) | Read-only. Choose explicit application or live commits and optional debouncing. |
| `createEditor` | `(context:` [`UiFilterEditorContext`](UiFilterEditorContext.md)`<V>) =>` [`UiFilterEditorInstance`](UiFilterEditorInstance.md)`<V>` | Create an editor for the current criterion and wire its draft changes. |

## Usage

Required members: stable nonempty key; label(): string; read(Readonly<F>): V; write(Readonly<F>, V): F; equals(V,V): boolean; isActive(V): boolean; summarize(V): UiFilterSummary; editing: UiFilterEditingPolicy; createEditor(UiFilterEditorContext<V>): UiFilterEditorInstance<V>.

Optional members: readonly fieldKeys: string[]; clear(Readonly<F>): F; removeSummaryItem(Readonly<F>, key): F; available(): boolean; disabled(): boolean. Field keys are associations, not inferred query ownership. Availability/default enabled is true; disabled default false. Summary and label callbacks may read localization reactively.

Read/write/equality/activity/summary are synchronous, side-effect-free business interpretation. Never mutate query values; write receives current criteria and preserves unrelated properties. Equality includes all query properties owned by this definition. Arbitrary value/editor types and compound writes are supported; overlapping writers require business coordination. clear means unrestricted according to the business, not necessarily null/empty or reset to initial defaults.

Verify scalar, choice, compound and opaque custom editors; none-selected versus unrestricted; immutable restrictions; localization; and summary item removal.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.
