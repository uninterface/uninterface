# createUiTypographyPlugin

Add this optional Vite plugin to keep CSS in sync as you edit a JSON typography profile. Import shipped or pre-generated stylesheets directly. To generate a static stylesheet from a profile, use [createUiTypographyCss](createUiTypographyCss.md).

## API

### Import

```ts
import { createUiTypographyPlugin } from '@uninterface/uninterface/vite'
```

### Declaration

```ts
import type { Plugin } from 'vite'

export declare function createUiTypographyPlugin(options?: {
  livePreset?: { importId: string; stylesheet: string }
}): Plugin
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | Optional object | Supply `livePreset` when editing a backend preset from source. |

### Returns

| Return value | Meaning |
| --- | --- |
| `import('vite').Plugin` | Compiles `.typography.json?ui-typography` imports and hot-updates their stylesheets. With `livePreset`, it also generates a backend stylesheet in dev. |

## Usage

For live updates to an application profile, register `createUiTypographyPlugin()` in Vite and add `import './app.typography.json?ui-typography'` to the application entry. The plugin also compiles that import during production builds. The file uses the [`UiTypographyProfile`](../types/UiTypographyProfile.md) format. TypeScript applications can include the `@uninterface/uninterface/vite/client` declarations. An invalid file reports a build or dev error naming the profile. [Setup and example](../../guides/typography.md#customize-fonts-with-a-profile)

## Edit a backend preset from source

| Live preset field | Type | Meaning |
| --- | --- | --- |
| `importId` | `string` | Stylesheet specifier used in JavaScript imports and CSS `@import`. |
| `stylesheet` | `string` | Existing static stylesheet path, absolute or relative to the Vite project root. Put `font.typography.json` beside it. |

In a Vite app linked to a backend checkout, map the stylesheet import to the backend’s source file:

```ts
import { createRequire } from 'node:module'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createUiTypographyPlugin } from '@uninterface/uninterface/vite'

const require = createRequire(import.meta.url)
const importId = '@uninterface/backend/font.css'

export default defineConfig({
  plugins: [
    vue(),
    createUiTypographyPlugin({
      livePreset: { importId, stylesheet: require.resolve(importId) },
    }),
  ],
})
```

The dev server generates a cached CSS file from the adjacent profile. The profile should set `mode: 'preset'`. JavaScript imports and CSS `@import` use the same generated file. Once the server is running, invalid edits report the profile path in the terminal and preserve the last valid CSS. If the adjacent profile is absent, the import resolves normally. Production builds and preview use the normal stylesheet resolution. [Backend typography contract](../backend/presentation.md#typography-delivery)

## Observable verification

Edit a profile value with a draft open. Verify that the computed font updates and the form retains focus and input. For a live backend preset, try both stylesheet import forms and check that a malformed edit preserves the last valid font stack. Build an application profile for production and inspect its generated CSS. Build with a live backend preset mapping and verify that the backend’s static stylesheet supplies the preset.
