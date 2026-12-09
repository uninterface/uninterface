# formatUiMoney

Formats a scaled integer as localized currency for read-only display.

## API

### Import

```ts
import { formatUiMoney } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiMoneyFormatOptions } from '@uninterface/uninterface'

export declare function formatUiMoney(
  value: number,
  options: UiMoneyFormatOptions,
): string
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | `number` | Safe integer in the provided currency's configured minor units. |
| `options` | [`UiMoneyFormatOptions`](../types/UiMoneyFormatOptions.md) | Formatting locale, currency and scale. |

### Returns

| Return value | Meaning |
| --- | --- |
| `string` | Localized currency text for read-only presentation. |

## Usage

```ts
formatUiMoney(1251, { locale: 'de-DE', currency: 'USD', scale: 2 })
```

Supply all fields in [`UiMoneyFormatOptions`](../types/UiMoneyFormatOptions.md). Invalid formatting options and values outside the safe integer range throw. Currency text may include spaces or direction marks from `Intl`. For editable text, use [createUiNumberCodec](createUiNumberCodec.md) with the same locale and scale.
