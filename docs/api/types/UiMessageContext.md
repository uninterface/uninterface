# UiMessageContext

Supplied to a message function.

## API

### Import

```ts
import type { UiMessageContext } from '@uninterface/uninterface/i18n'
```

### Declaration

```ts
export interface UiMessageContext {
  locale: string
  params: Readonly<Record<string, string | number>>
  plural(
    count: number,
    forms: Partial<Record<Intl.LDMLPluralRule, string>> & {
      other: string
    },
  ): string
  number(value: number, options?: Intl.NumberFormatOptions): string
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `locale` | `string` | Locale of the resolved resource pack for this message. |
| `params` | `Readonly<Record<string, string \| number>>` | Arguments supplied by the message descriptor. Defaults to an empty record. |
| `plural` | `(count: number, forms: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string; }) => string` | Select a form using `Intl.PluralRules(locale)`. Falls back to the required `other` form when the selected form is absent. |
| `number` | `(value: number, options?: Intl.NumberFormatOptions) => string` | Format a numeric substitution using the independent application formatting locale. |

## Usage

Authors interpolate values with ordinary TypeScript; Uninterface does not invent a message syntax. Verification must include one/other behavior and a language with additional categories when that language is added.
