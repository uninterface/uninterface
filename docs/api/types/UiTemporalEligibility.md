# UiTemporalEligibility

Dates, times and intervals: `UiTemporalEligibility`

## API

### Import

```ts
import type { UiTemporalEligibility } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiTemporalEligibility =
  | ((value: string) => boolean)
  | {
      values: Readonly<Record<string, boolean>>
      otherwise: boolean
    }
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `values` | `Readonly<Record<string, boolean>>` | Explicit eligibility by canonical string. Available on the lookup-object variant. |
| `otherwise` | `boolean` | Required fallback for values missing from the lookup object. |

### Variants

| Variant | Meaning |
| --- | --- |
| Predicate | Return a synchronous eligibility decision for the value. |
| Lookup | Use the supplied `values` map and its `otherwise` fallback. |

## Ownership and implementation

Use the same rule for field validation and picker candidates. See the [eligibility contract](../../contracts/date-time.md#allowed-and-disallowed-values) for canonical input domains and combination rules.

## Observable verification

Check explicit allow and deny decisions, the lookup fallback and rejection of nonsynchronous results.
