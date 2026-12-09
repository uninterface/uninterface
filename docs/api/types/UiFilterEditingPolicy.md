# UiFilterEditingPolicy

`UiFilterEditingPolicy = { commit: 'explicit' } | { commit: 'live'; debounceMs?: number }`.

## API

### Import

```ts
import type { UiFilterEditingPolicy } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiFilterEditingPolicy =
  | {
      readonly commit: 'explicit'
    }
  | {
      readonly commit: 'live'
      readonly debounceMs?: number
    }
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `commit` | `"explicit" \| "live"` | Read-only. `'explicit'` waits for a submit action such as Enter or Apply. `'live'` schedules a commit after a meaningful draft change. |
| `debounceMs` | `number` | Read-only. Optional finite nonnegative delay in milliseconds for `'live'` commits. |

### Variants

| Variant | Meaning |
| --- | --- |
| `explicit` | Apply the draft on a submit action. |
| `live` | Apply valid drafts as they change, with optional debouncing. |

## Usage

Newer edits supersede old timers/validation; same-turn changes may coalesce. Initialization, synchronization and presentation changes never schedule queries. Invalid drafts do not commit. Policy is fixed per created session; context does not override it.

Verify live choices, optional delayed text editing, explicit range submission, canceled timers and no implicit blur policy.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.
