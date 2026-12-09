# UiTypographyProfile

Describe an application or backend's ordered font families at the document and explicit language boundaries.

## API

### Import

```ts
import type { UiTypographyProfile } from '@uninterface/uninterface/vite'
```

### Declaration

```ts
export interface UiTypographyProfile {
  mode?: 'override' | 'preset'
  text?: readonly string[]
  monospace?: readonly string[]
  languages?: Readonly<
    Record<
      string,
      Partial<
        Record<
          'text' | 'monospace',
          readonly string[] | { before: string; families: readonly string[] }
        >
      >
    >
  >
}
```

### Fields

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `mode` | `'override' \| 'preset'` | No | Defaults to `'override'` for an application. Backends use `'preset'`. |
| `text` | `readonly string[]` | No | Nonempty default family list for ordinary text, in priority order. |
| `monospace` | `readonly string[]` | No | Nonempty default family list for `code`, `pre`, `kbd`, and `samp`, in priority order. |
| `languages` | Read-only dictionary | No | Language ranges mapped to shifts in either role. A role can replace the default list or insert `families` before the named family in that role’s default. |

## Usage

Use plain family names, such as `"Noto Sans CJK TC"` or `"monospace"`. Include generic fallbacks explicitly. A language key may list several comma-separated tags, such as `"zh-Hans, zh-CN, zh-SG"`. Matching is case-insensitive and follows CSS language-prefix matching. For a role defined by two matching ranges, the range with more subtags wins. Each explicit `lang` starts from the profile defaults and applies matching ranges. A role you leave unspecified uses the lower-priority stack, such as the backend preset in override mode. [Typography setup](../../guides/typography.md#customize-fonts-with-a-profile)
