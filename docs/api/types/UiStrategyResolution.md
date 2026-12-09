# UiStrategyResolution

Reactive query result payload. No-answer means no applicable supported contributions. No-agreement means eligible contributions did not agree. Contributor names are diagnostic, can repeat and are not identity or priority. Unanswered retains supported ordinary presentation.

## API

### Import

```ts
import type { UiStrategyResolution } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiStrategyResolution<T> =
  | {
      readonly status: 'answered'
      readonly value: T
      readonly contributors: readonly string[]
    }
  | {
      readonly status: 'unanswered'
      readonly reason: 'no-answer' | 'no-agreement'
      readonly contributors: readonly string[]
    }
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Value carried by the strategy factory or query. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `status` | `"answered" \| "unanswered"` | Read-only. Whether the query obtained an agreed value. |
| `value` | `T` | Read-only. Agreed result when `status` is `'answered'`. |
| `contributors` | `readonly string[]` | Read-only. Names of contributing strategies. |
| `reason` | `"no-answer" \| "no-agreement"` | Read-only. Reason resolution produced no value when `status` is `'unanswered'`. |

### Variants

| Variant | Meaning |
| --- | --- |
| `answered` | The contributing strategies agreed on a value. |
| `unanswered` | No eligible answer or no agreement. The result carries a reason. |

## Usage

See the strategy contract for [how query results are resolved](../../contracts/strategy.md#queries-and-agreement).
