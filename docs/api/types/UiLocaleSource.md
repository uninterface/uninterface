# UiLocaleSource

Core and native locale sources follow their own loading rules.

## API

### Import

```ts
import type { UiLocaleSource } from '@uninterface/uninterface/i18n'
```

### Declaration

```ts
import type { UiMessagePack } from '@uninterface/uninterface/i18n'

export interface UiLocaleSource<T = UiMessagePack> {
  resources: Readonly<Record<string, T | (() => T | Promise<T>)>>
  aliases?: Readonly<Record<string, string | readonly string[]>>
  lazy?: boolean
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Resource pack supplied for each locale. Defaults to [`UiMessagePack`](UiMessagePack.md). |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `resources` | `Readonly<Record<string, T \| (() => T \| Promise<T>)>>` | Locale tags mapped to resource packs or synchronous/asynchronous pack loaders. |
| `aliases` | `Readonly<Record<string, string \| readonly string[]>>` | Optional. Map locale requests to the corresponding resource tags. |
| `lazy` | `boolean` | Optional. Set to `true` on an application namespace to defer loading until `await i18n.loadNamespace(namespace)`. Defaults to eager loading. |

## Usage

Resource keys are locale tags. Aliases give ordered compatible resource candidates. Resolution prefers exact resources, aliases, compatible likely-script/language resources and then configured fallback. It validates tags and avoids alias cycles. A loader is a zero-argument function returning one resource pack; failed loads are retryable. Successful resources are cached per control. `T` permits native backend locale objects as well as ordinary message packs.

Acceptance: `zh-Hans` can map to a native `zh-CN` resource without changing the requested locale or formatting region; Traditional Chinese must not silently select Simplified Chinese.
