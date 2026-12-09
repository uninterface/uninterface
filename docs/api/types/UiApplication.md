# UiApplication

The Vue application returned by [createUiApplication](../functions/createUiApplication.md), with installed Uninterface services.  Normal Vue `mount`, `use`, `provide` and `config` APIs remain available.

## API

### Import

```ts
import type { UiApplication } from '@uninterface/uninterface/setup'
```

### Declaration

```ts
import type { UiI18nControl } from '@uninterface/uninterface/i18n'
import type { UiIconCatalogue } from '@uninterface/uninterface/icons'
import type { UiColorModeControl } from '@uninterface/uninterface/theme'
import type { App } from 'vue'

export type UiApplication = App & {
  readonly ui: {
    colorMode?: UiColorModeControl
    dispose(): void
    i18n: UiI18nControl
    icons: UiIconCatalogue
    measurementStyles: Readonly<Record<string, string>>
    ready: Promise<void>
  }
}
```

### Fields

#### UI services

The readonly `ui` property exposes:

| Field | Type | Meaning |
| --- | --- | --- |
| `i18n` | [`UiI18nControl`](UiI18nControl.md) | Application language, resources and formatting |
| `icons` | [`UiIconCatalogue`](UiIconCatalogue.md) | Immutable catalogue for this application |
| `measurementStyles` | `Readonly<Record<string, string>>` | Current [theme measurement](../../guides/theme-measurements.md) custom properties, available to the server renderer before mount |
| `colorMode` | [`UiColorModeControl`](UiColorModeControl.md) | Optional. Mode service when supported by the backend integration |
| `ready` | `Promise<void>` | Initial resource readiness; await before mount or SSR rendering |
| `dispose` | `() => void` | Release services for an abandoned or server-rendered app; attempts all releases, reporting errors afterward; repeated calls are safe |
| `ui` | `{ colorMode?:` [`UiColorModeControl`](UiColorModeControl.md)`; dispose(): void; i18n:` [`UiI18nControl`](UiI18nControl.md)`; icons:` [`UiIconCatalogue`](UiIconCatalogue.md)`; measurementStyles: Readonly<Record<string, string>>; ready: Promise<void>; }` | Read-only reference to the application-owned Uninterface services. |

Change language through the locale control, not global runtime metadata. `colorMode` is absent when the backend lacks its integration; supplying explicit color-mode options then fails.

## Lifecycle and verification

Unmounting disposes locale and color-mode work and restores owned document settings. A never-mounted application must be explicitly disposed. Backend integration and core must keep application services isolated; independent applications can select different locales and icon overrides. Different simultaneous color modes within one document are outside the supported color-mode contract.

Use `app.ui.dispose()` in the server request's `finally`, including readiness/render failures. Dispose owned business sessions separately. See [application isolation](../../guides/application-isolation.md) for ID namespaces, cleanup errors and hydration obligations.
