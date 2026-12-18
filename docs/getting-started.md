# Add Uninterface to a Vue project

Use `@uninterface/uninterface` for business-facing components and controls, together with one presentation backend. Backend selection belongs to project setup; individual business components use the same public imports.

## Requirements

Use Node.js 24 or 26 and a Vue 3 project compatible with the current `^3.5.18` peer dependency. Use a bundler that processes Vue single-file components, such as Vite with `@vitejs/plugin-vue`. TypeScript projects should use Vue-aware type checking, such as `vue-tsc`.

These instructions assume an existing Vue application. For a published npm installation, read
the Markdown shipped with your installed Core at
`node_modules/@uninterface/uninterface/docs/README.md`. Check the installed versions with
`npm ls @uninterface/uninterface @uninterface/backend`. Use the backend setup guide for its
installed version. If you are working from source, use the
[API reference for this checkout](api/README.md).

## Package format

Core's compiled package provides ESM and TypeScript declarations. To use a local Core checkout, follow the selected backend's setup guide and substitute the tarball path for the Core package argument in its install command. Build the tarball from the Core checkout using the [package build instructions](architecture/package-build.md).

## Resolve core and select a backend

Browse the [public Uninterface backend repositories](https://github.com/orgs/uninterface/repositories?q=backend-).
From the backend's README, follow **Application setup** for installation, compatible versions,
build plugins and stylesheet imports. Open its **Capability manifest** and check the IDs your
application needs against `provides`. If the backend is already installed, read the manifest at
`node_modules/@uninterface/backend/capabilities.json` and use the setup guide for the installed version.

Make `@uninterface/uninterface` available to the application and resolve the chosen backend under `@uninterface/backend`. The alias must resolve to the same package for the bundler and TypeScript, including imports from core. Core resolves the descriptor and statically imported component views through that alias. Keep one runtime copy of Vue and core.

In a Vite app that consumes Core or its selected backend as Vue/TypeScript source, follow the selected backend's dependency optimizer configuration. Excluding Core and the backend alias from prebundling keeps setup and views on the same modules during development, so they share Vue injection keys.

## Configure Vite

The selected backend's setup guide lists any required build hooks and
dependency-resolution settings. Start with the Vue plugin in `vite.config.ts`
and apply that guide's additions.

```ts
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
})
```

For TypeScript, use `"moduleResolution": "Bundler"` and run `vue-tsc` to
check the application's Vue components and imports.

## Initialize the application

Use this application entry after applying the selected backend's setup.
Check its guide for stylesheet side effects and any additional imports.
`createUiApplication` loads the backend's integration descriptor through the alias.

```ts
// src/main.ts
import { createUiApplication } from '@uninterface/uninterface/setup'
import '@uninterface/backend/font.css'
import '@uninterface/backend/style.css'
import App from './App.vue'

const app = createUiApplication(App, {
  i18n: { locale: 'en', formattingLocale: 'en-US' },
  document, // Explicit ownership of this document's lang and dir.
  requires: ['actions.v1'],
})
await app.ui.ready
app.mount('#app')
```

Mount into your Vue application's existing `#app` element. Add routing and
other application plugins with `app.use(...)` before mounting; Core installs
the selected backend integration. Omit `document` for an embedded app.
For SSR, use a fresh app per request, pass `ssr: true` and use the same
stable `idPrefix` when hydrating. Await readiness and dispose the server
app in `finally`. [Application isolation and SSR](guides/application-isolation.md)

The entry above uses the selected backend’s native stack without font
downloads. For CDN delivery, local assets, or an application-owned stack, follow
the selected backend’s setup and [typography guide](guides/typography.md).

## Optional document margin policy

When your application owns the document and wants no outer body margin, apply the public class in its HTML entry:

```html
<body class="uninterface-body-margin0">
  <div id="app"></div>
</body>
```

Load the core stylesheet once in the application entry:

```ts
import '@uninterface/uninterface/style.css'
```

Core supplies this backend-independent utility. Declare `style.body-margin0.v1` in the application's required capabilities; HTML class usage is not automatically discovered by the capability checker. This removes body margins only. It does not change scrolling, padding or descendant styles, and UiApp does not apply it automatically. An embedded application leaves this choice to the document owner.

See the [class reference](api/styling-classes/uninterface-body-margin0.md) for its scope, cascade behavior and backend obligations.

## Use semantic components

Use this `App.vue` to check a basic interaction after configuring any compatible backend.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { UiApp, UiButton, UiContent } from '@uninterface/uninterface'

const reviewed = ref(false)
</script>

<template>
  <UiApp>
    <UiContent>
      <h1>Review request</h1>
      <p>Confirm that you have reviewed the request.</p>
      <UiButton
        :disabled="reviewed"
        @click="reviewed = true"
      >
        Mark reviewed
      </UiButton>
      <p v-if="reviewed" role="status">Request reviewed.</p>
    </UiContent>
  </UiApp>
</template>
```

Run your Vue app and activate **Mark reviewed**. The button becomes disabled and **Request reviewed.** appears as a status message. The example keeps its state in memory. The application decides what reviewing means and how to persist it. The button provides action semantics, and the backend supplies its appearance and interaction treatment. The heading and explanatory content remain ordinary HTML.

[`UiApp`](api/components/UiApp.md) supplies the application surface through the selected backend and inherits the document typography established by backend assembly. It follows ordinary document flow; the application supplies its content and internal layouts. Individual Uninterface components can also be used without UiApp.

[`UiContent`](api/components/UiContent.md) gives ordinary content backend-owned insets while preserving the available outer width. Use it inside main/footer or other intended content areas; UiApp itself remains free of content padding and width constraints.

Initialize the application with `createUiApplication` from `@uninterface/uninterface/setup`. Message resources and icon overrides belong to setup, independently of component nesting. See [localization and icons](guides/localization-and-icons.md).

For an actual editor, encapsulate field definitions, codecs, validation, and control lifetime inside a business component. Its consumer should normally provide typed data and a save operation. Follow [business component composition](guides/business-components.md), then use [control bindings](guides/control-bindings.md) for submit/reset activity and availability.

Try the [record editor](examples/README.md#edit-a-record) for validation, retry and reset, or
the [record browser](examples/README.md#browse-records-as-a-table-or-cards) for one list session
shared by table and card presentations.

## Inspect the selected assembly

Use `getUiRuntime` from `@uninterface/uninterface` for the backend name, description, adapter version, toolkit dependency versions, theme vocabulary and capability checks. Business components do not need to import the backend package. See [runtime information](guides/runtime-information.md).

Optional detector setup uses `@uninterface/uninterface/responsive`; theme authoring uses `@uninterface/uninterface/theme`. Vite applications can load SVG files into icon catalogues with `createUiIconPlugin` from `@uninterface/uninterface/vite`; see [SVG setup](guides/localization-and-icons.md#svg-files). Ordinary components, controls and common types remain in core. The [API entry-point table](api/README.md#entry-points-by-responsibility) maps each audience to its imports.

If setup reports a missing capability, use the ID in the error to check the selected backend's
capability manifest and compatible Core version. If module resolution fails, verify that
`@uninterface/backend` resolves to the intended package and follow that backend's Vite setup.

## Continue

- [Usage principles](guides/README.md): scope, responsibility boundaries, and evidence-based decisions.
- [API reference](api/README.md): individual components, factories, types, and constants.
- [Current implementation](api/README.md): capabilities and limitations.
- [Architecture](architecture/README.md): how controls, Vue components, and backend views connect.
