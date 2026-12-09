# createUiDateCodec

Parses and formats date-only drafts.

## API

### Import

```ts
import { createUiDateCodec } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCodec,
  UiTemporalOptions,
  UiTemporalValue,
} from '@uninterface/uninterface'

export declare function createUiDateCodec(
  options?: UiTemporalOptions,
): UiCodec<UiTemporalValue, UiTemporalValue>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiTemporalOptions`](../types/UiTemporalOptions.md) | Calendar date and interval options. Omit to use the codec defaults. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiCodec`](../types/UiCodec.md)`<`[`UiTemporalValue`](../types/UiTemporalValue.md)`,` [`UiTemporalValue`](../types/UiTemporalValue.md)`>` | A codec for date-only drafts and values. It retains date semantics without converting a date into an instant. |

## Usage

Date-only ranges include both endpoints. An equal start and end describes one day. See [temporal input and interval rules](../../guides/temporal-inputs.md) for supported
formats, range options and unbounded endpoints.

## Observable verification

Check that February 29 parses in a leap year and that impossible dates fail.
