# createUiDateTimeCodec

Parses and formats date-time drafts.

## API

### Import

```ts
import { createUiDateTimeCodec } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCodec,
  UiTemporalOptions,
  UiTemporalValue,
} from '@uninterface/uninterface'

export declare function createUiDateTimeCodec(
  options: UiTemporalOptions & {
    output: 'date'
  },
): UiCodec<UiTemporalValue<Date>, UiTemporalValue>
export declare function createUiDateTimeCodec(
  options: UiTemporalOptions & {
    output: 'unixSeconds' | 'unixMilliseconds'
  },
): UiCodec<UiTemporalValue<number>, UiTemporalValue>
export declare function createUiDateTimeCodec(
  options?: UiTemporalOptions & {
    output?: 'string'
  },
): UiCodec<UiTemporalValue, UiTemporalValue>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiTemporalOptions`](../types/UiTemporalOptions.md) `& { output: 'date'; }`<br>[`UiTemporalOptions`](../types/UiTemporalOptions.md) `& { output: 'unixSeconds' \| 'unixMilliseconds'; }`<br>[`UiTemporalOptions`](../types/UiTemporalOptions.md) `& { output?: 'string'; }` | Date-time interpretation, including timezone and output selection. Omission or `output: 'string'` selects string values. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiCodec`](../types/UiCodec.md)`<`[`UiTemporalValue`](../types/UiTemporalValue.md)`<Date>,` [`UiTemporalValue`](../types/UiTemporalValue.md)`>` | Parsed values use `Date` for `output: 'date'`. |
| [`UiCodec`](../types/UiCodec.md)`<`[`UiTemporalValue`](../types/UiTemporalValue.md)`<number>,` [`UiTemporalValue`](../types/UiTemporalValue.md)`>` | Parsed values use seconds or milliseconds for the corresponding Unix output option. |
| [`UiCodec`](../types/UiCodec.md)`<`[`UiTemporalValue`](../types/UiTemporalValue.md)`,` [`UiTemporalValue`](../types/UiTemporalValue.md)`>` | Parsed values use strings when `output` is omitted or set to `'string'`. |

## Usage

Date-time ranges include the start and exclude the end. Choose an explicit timezone when converting editable local time to an instant. See [temporal input and interval rules](../../guides/temporal-inputs.md) for supported
formats, range options and unbounded endpoints.

## Observable verification

Check that a DST gap fails in the selected timezone and each output option produces its documented value type.
