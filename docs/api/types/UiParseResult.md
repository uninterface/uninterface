# UiParseResult

This discriminated union is the resolved result of [`UiCodec`](UiCodec.md).parse and [`UiFieldControl`](UiFieldControl.md).read. Test `ok` before using `value` or `issue`.

## API

### Import

```ts
import type { UiParseResult } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiMessageDescriptor } from '@uninterface/uninterface/i18n'

export type UiParseResult<T> =
  | {
      ok: true
      value: T
    }
  | {
      ok: false
      issue: string | UiMessageDescriptor
    }
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business value produced by successful parsing. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `ok` | `true \| false` | Discriminator for successful parsing or a parse issue. |
| `value` | `T` | Parsed business value. Available when `ok` is `true`. |
| `issue` | `string \|` [`UiMessageDescriptor`](UiMessageDescriptor.md) | Feedback explaining a failed parse. Available when `ok` is `false`. |

### Variants

| Variant | Meaning |
| --- | --- |
| `ok: true` | Parsing succeeded and the result carries a value. |
| `ok: false` | Parsing failed and the result carries a public issue. |

## Usage

```ts
const result = await amount.read()
if (result.ok) useAmount(result.value)
else showIssue(result.issue)
```

Success carries a business value, including valid `false`, `0`, or empty values where permitted by rules. Failure carries actionable human-readable text; an empty issue is not useful feedback. It does not carry backend styling, a DOM reference, or pending state. Await asynchronous parsing/reading before examining it. Ordinary invalid input is a failed result, distinct from an unmet capability, which throws.

Core must preserve the union's meaning and avoid truthiness-based rejection of values. Backends present the published issue; they do not reinterpret parse results. Acceptance includes saving an unchecked checkbox as `false` and rejecting malformed amounts without truncating input.

See [validation issue translation](../../contracts/form.md#asynchronous-validation) for literal messages and reactive translation.