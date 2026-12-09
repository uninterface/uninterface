# UiTemporalControl

Dates, times and intervals: `UiTemporalControl`

## API

### Import

```ts
import type { UiTemporalControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFieldControl,
  UiTemporalInputBinding,
  UiTemporalValue,
} from '@uninterface/uninterface'

export interface UiTemporalControl<T = UiTemporalValue> {
  readonly field: UiFieldControl<T, UiTemporalValue>
  readonly bindings: {
    dateInput?: UiTemporalInputBinding<T>
    timeInput?: UiTemporalInputBinding<T>
    dateTimeInput?: UiTemporalInputBinding<T>
  }
  dispose(): void
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Accepted business value produced by the temporal field. Defaults to [`UiTemporalValue`](UiTemporalValue.md). |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `field` | [`UiFieldControl`](UiFieldControl.md)`<T,` [`UiTemporalValue`](UiTemporalValue.md)`>` | Read-only. Field carrying the accepted temporal value and editable draft. |
| `bindings` | `{ dateInput?:` [`UiTemporalInputBinding`](UiTemporalInputBinding.md)`<T>; timeInput?:` [`UiTemporalInputBinding`](UiTemporalInputBinding.md)`<T>; dateTimeInput?:` [`UiTemporalInputBinding`](UiTemporalInputBinding.md)`<T>; }` | Read-only. The editor binding for the configured temporal kind. |
| `dispose` | `() => void` | End control-owned work and release its resources. |

## Ownership and implementation

Keep the temporal control for the business editing session. Its field owns validation, reset and semantic dirty comparison. Dispose it with that session.

## Observable verification

Verify equivalent normalized drafts do not become dirty, reset restores the accepted value and disposal disables the borrowed binding.
