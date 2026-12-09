# UiTemporalInputBinding

Dates, times and intervals: `UiTemporalInputBinding`

## API

### Import

```ts
import type { UiTemporalInputBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFieldControl,
  UiTemporalKind,
  UiTemporalOptions,
  UiTemporalValue,
} from '@uninterface/uninterface'

export interface UiTemporalInputBinding<T = unknown> {
  readonly kind: UiTemporalKind
  readonly field: UiFieldControl<T, UiTemporalValue>
  readonly options: Readonly<UiTemporalOptions>
  readonly disabled: boolean
  display(value: string): string
  candidate(value: string): string
  eligible(value: string): boolean
  set(value: UiTemporalValue): Promise<void>
  validate(): Promise<boolean>
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Accepted business value produced by the temporal field. Defaults to `unknown`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | [`UiTemporalKind`](UiTemporalKind.md) | Read-only. Identifies the date, time or datetime editor. |
| `field` | [`UiFieldControl`](UiFieldControl.md)`<T,` [`UiTemporalValue`](UiTemporalValue.md)`>` | Read-only. Field that owns the temporal draft and validation. |
| `options` | `Readonly<`[`UiTemporalOptions`](UiTemporalOptions.md)`>` | Read-only. Resolved temporal policy supplied to the editor. |
| `disabled` | `boolean` | Read-only. Whether editing is currently restricted. |
| `display` | `(value: string) => string` | Canonical values to local wall-clock projection, preserving the instant. |
| `candidate` | `(value: string) => string` | Convert a displayed editor value into the configured value representation. |
| `eligible` | `(value: string) => boolean` | Test whether a candidate is selectable under the configured eligibility rules. |
| `set` | `(value:` [`UiTemporalValue`](UiTemporalValue.md)`) => Promise<void>` | Send the edited value to the field. |
| `validate` | `() => Promise<boolean>` | Explicitly validate the current draft and report validity. |

## Ownership and implementation

The binding projects one owning field into a compatible view. The [temporal control contract](../../contracts/date-time.md#control-and-optional-field-presentation) defines view borrowing and matching field ownership.

## Observable verification

Check canonical candidate conversion, display projection, eligibility, disabled guards and validation through the owning field.
