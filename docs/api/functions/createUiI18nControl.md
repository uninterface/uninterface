# createUiI18nControl

Creates a standalone localization control.

## API

### Import

```ts
import { createUiI18nControl } from '@uninterface/uninterface/i18n'
```

### Declaration

```ts
import type {
  UiI18nControl,
  UiI18nOptions,
  UiLocaleSource,
} from '@uninterface/uninterface/i18n'

export declare function createUiI18nControl(
  options?: UiI18nOptions,
  native?: {
    source: UiLocaleSource<unknown>
    commit(resource: unknown, locale: string): void
  },
): UiI18nControl
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiI18nOptions`](../types/UiI18nOptions.md) | Starting locale, resources and formatting options for the standalone control. |
| `native` | `{ source:` [`UiLocaleSource`](../types/UiLocaleSource.md)`<unknown>; commit(resource: unknown, locale: string): void; }` | Optional bridge for loading and synchronously committing native toolkit locale resources. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiI18nControl`](../types/UiI18nControl.md) | An application-owned localization control. Await its `ready` promise and dispose it when finished. |

Creates a standalone application-owned locale control. Ordinary Vue applications receive one through createUiApplication; this factory supports independent controls and integration tests. Await `ready` before consuming initially selected non-English or application resources. `dispose()` cancels pending activation, releases cached resources and prevents further updates.

The optional native bridge prepares resources with core before committing; its commit must be synchronous, nonthrowing and free of external side effects. Application setup normally owns it. The control never reads navigator/document or guesses currency/time zone. See [`UiI18nControl`](../types/UiI18nControl.md) for methods and error behavior.

## Observable verification

Verify a failed native/resource load leaves the active language intact; a superseded request cannot overwrite newer state; independent instances do not share mutable language/resources.

The returned control also provides `lt(message)` to create a lazy text source outside Vue setup. It resolves through this instance on each read and shares the same resource and lifetime semantics as `text(message)`. See [text sources](../../guides/text-sources.md).
