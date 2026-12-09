# createUiTimeCodec

Parses and formats time-only drafts.

## API

### Import

```ts
import { createUiTimeCodec } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiCodec,
  UiTemporalOptions,
  UiTemporalValue,
} from '@uninterface/uninterface'

export declare function createUiTimeCodec(
  options?: UiTemporalOptions,
): UiCodec<UiTemporalValue, UiTemporalValue>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiTemporalOptions`](../types/UiTemporalOptions.md) | Time-of-day and interval options. Omit to use the codec defaults. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiCodec`](../types/UiCodec.md)`<`[`UiTemporalValue`](../types/UiTemporalValue.md)`,` [`UiTemporalValue`](../types/UiTemporalValue.md)`>` | A codec for time-only drafts and values, including an extended end when the options permit it. |

## Usage

Time ranges include the start and exclude the end. An extended end can represent an overnight interval where enabled. See [temporal input and interval rules](../../guides/temporal-inputs.md) for supported
formats, range options and unbounded endpoints.

## Observable verification

Check that an extended-hour end round-trips under the matching options.
