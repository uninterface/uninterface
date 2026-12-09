# uiTheme

Theme-authoring operations for declaring semantic color extensions.

## API

### Import

```ts
import { uiTheme } from '@uninterface/uninterface/theme'
```

### Declaration

```ts
import type { UiThemeColorDefinition } from '@uninterface/uninterface/theme'

export declare const uiTheme: Readonly<{
  colors: Readonly<{
    define: <const T extends Record<string, UiThemeColorDefinition>>(
      definitions: T,
    ) => Readonly<{ [K in keyof T]: UiThemeColorDefinition }>
  }>
}>
```

The `uiTheme` object and its `colors` group are frozen. The theme entry point can be used
without loading a backend or Vue components.

### Methods

#### colors.define(definitions)

Creates reusable definitions for semantic color roles. The caller supplies the returned
definitions to its backend integration.

##### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Inferred map of string keys to [`UiThemeColorDefinition`](../types/UiThemeColorDefinition.md) values. The return type retains the map's keys. |

##### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `definitions` | `T` | Required. Map each extension name to a definition with a nonempty description. |

##### Returns

| Return value | Meaning |
| --- | --- |
| `Readonly<{ [K in keyof T]:` [`UiThemeColorDefinition`](../types/UiThemeColorDefinition.md) `}>` | A new frozen map with the same keys. Each definition is copied and frozen. |

Invalid input throws, including from JavaScript callers. Role names start with a lowercase
letter and may then contain lowercase letters, digits, and hyphens. Reserved object names and
the [baseline roles](../types/UiDefaultThemeColor.md) are rejected as extensions.

## Usage

Derive the project's TypeScript vocabulary from the same map the backend uses.

```ts
import { uiTheme } from '@uninterface/uninterface/theme'

const colors = uiTheme.colors.define({
  premium: { description: 'Premium offering or membership' },
})

declare module '@uninterface/uninterface/theme' {
  interface UiThemeColorExtensions extends Record<keyof typeof colors, true> {}
}
```

The augmentation adds type keys project-wide. Supply the definitions through the backend's
`themeColors` metadata. The installed backend implements the visual roles and declares
`theme.color.<name>.v1` for each supported extension. Business components use
[`UiThemeColor`](../types/UiThemeColor.md) and can inspect installed support through
[`getUiRuntime().theme.colors`](../functions/getUiRuntime.md). [Theme colors guide](../../guides/theme-colors.md)

## Observable verification

Verify that TypeScript retains the literal extension keys, that the map and its definitions are
frozen, and that invalid definitions and unsupported roles are rejected.
