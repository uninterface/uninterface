# createUiApplication

Creates a Vue application with Uninterface services and the selected backend integration.

## API

### Import

```ts
import { createUiApplication } from '@uninterface/uninterface/setup'
```

### Declaration

```ts
import type {
  UiApplication,
  UiApplicationOptions,
} from '@uninterface/uninterface/setup'
import type { Component } from 'vue'

export declare function createUiApplication(
  root: Component,
  options?: UiApplicationOptions,
): UiApplication
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `root` | `Component` | Vue component to mount as the application root. |
| `options` | [`UiApplicationOptions`](../types/UiApplicationOptions.md) | Application services, requirements, document ownership, or SSR setup. Omit to use the application defaults. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiApplication`](../types/UiApplication.md) | An application with its Uninterface services under `app.ui`. Await `app.ui.ready` before mounting. |

The factory installs app-scoped localization, a semantic icon catalogue and the selected backend’s native integration. It checks the declared `requires`. Use the returned `app.use(...)` for routing and other plugins, await `app.ui.ready`, then mount. Set `ssr: true` for Vue's SSR/hydration factory; create one per request.

`idPrefix` supplies the generated-ID namespace (required for SSR/hydration); `colorMode` configures appearance ownership/inheritance and optional persistence; `i18n` configures resources/languages; `icons` replaces/adds catalogue definitions; `requires` lists capabilities; `document` exclusively owns document lang/dir; `backend` supplies an assembly-authored integration override; `ssr` selects SSR creation. See [`UiApplicationOptions`](../types/UiApplicationOptions.md).

Client-only apps get automatic prefixes. SSR and hydration must use the same explicit prefix, distinct for each root within a document. Duplicate mounted prefixes and concurrent document-language owners fail loudly. Disposal/rollback attempts every acquired service release even if one fails; rollback errors retain the setup failure as their cause. A readiness rejection still requires caller cleanup. See [application identity, cleanup and the verified SSR envelope](../../guides/application-isolation.md).

The static `@uninterface/backend/integration` supplies native contexts, resources, artwork and installation. It does not globally register all toolkit components. No business component needs that import. Missing capabilities/icons reject synchronously; unavailable locale resources reject `app.ui.ready`/`setLocale`. Unmount disposes locale and color-mode work and restores owned document attributes. Do not mount before readiness or separately install the toolkit plugin.

## Observable verification

Mount two apps in different languages. Verify that changing one leaves the other's messages and native context unchanged. Teleported menus retain native configuration and form drafts survive language changes. See [the guide](../../guides/localization-and-icons.md).

The `measurements` option supplies app-specific [theme measurements](../../guides/theme-measurements.md) and projects them into CSS.

See [application color mode](../../guides/color-mode.md) for supported backend requirements and SSR/hydration policy.
