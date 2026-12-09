# UiTemporalPresentation

Dates, times and intervals: `UiTemporalPresentation`

## API

### Import

```ts
import type { UiTemporalPresentation } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiTemporalPresentation {
  locale?: string
  hourCycle?: 'h12' | 'h23'
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `locale` | `string` | Optional. Locale used to present dates and times. |
| `hourCycle` | `'h12' \| 'h23'` | Optional. Supply a 12-hour or 24-hour clock presentation. |

## Ownership and implementation

Locale and hourCycle are presentation preferences fulfilled by the backend. Arbitrary display format/parse adapters are outside this API. See [canonical values and presentation](../../contracts/date-time.md#values-codecs-and-presentation).

## Observable verification

Change locale and hourCycle while retaining the field value, raw draft and focus. Verify that display preferences preserve codec and timezone semantics.
