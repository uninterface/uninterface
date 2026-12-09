# UiI18nOptions

Registered definitions are setup configuration. On language change, prepare registered application domains, the native locale and the core packs required by the current views or explicit preloads. Native locale mappings remain backend-owned. Verify that a failed load retains prior active messages.

## API

### Import

```ts
import type { UiI18nOptions } from '@uninterface/uninterface/i18n'
```

### Declaration

```ts
import type {
  UiLocaleSource,
  UiMessagePack,
} from '@uninterface/uninterface/i18n'

export interface UiI18nOptions {
  locale?: string
  formattingLocale?: string
  fallback?: string | false
  preloadCore?: readonly string[]
  resources?: Readonly<Record<string, UiLocaleSource>>
  overrides?: Readonly<Record<string, Readonly<Record<string, UiMessagePack>>>>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `locale` | `string` | Optional. Initial interface tag; `en`. Underscores accepted. |
| `formattingLocale` | `string` | Optional. Initial independent Intl locale; `en`. |
| `fallback` | `string \| false` | Optional. Cross-language resource fallback; `en`. False requires compatible resources. |
| `preloadCore` | `readonly string[]` | Optional. Core feature namespaces to prepare during `ready`, such as `uninterface.collections`. The common pack is always included. For server rendering and hydration, use the same list on both sides. Application setup defaults to preloading all core packs when `ssr: true` and this option is omitted. |
| `resources` | `Readonly<Record<string,` [`UiLocaleSource`](UiLocaleSource.md)`>>` | Optional. Namespaced application/plugin resources. Core reserves `uninterface.*` and `backend`. The `uninterface` entry can add complete language packs and aliases. Existing built-in locale replacements use overrides. |
| `overrides` | `Readonly<Record<string, Readonly<Record<string,` [`UiMessagePack`](UiMessagePack.md)`>>>>` | Optional. Namespace → canonical resource tag → explicit key replacements. |

## Usage

Complete custom core language packs include `ok` along with the other members of [`UiMessages`](UiMessages.md).
