# createUiTypographyPlugin

Import typography profiles as stylesheets in Vite development and production.

## API

### Import

```ts
import { createUiTypographyPlugin } from '@uninterface/uninterface/vite'
```

### Declaration

```ts
import type { Plugin } from 'vite'

export declare function createUiTypographyPlugin(): Plugin
```

### Returns

| Return value | Meaning |
| --- | --- |
| `import('vite').Plugin` | Resolves and compiles `.typography.json?ui-typography` imports and hot-updates the resulting stylesheet in dev. |

## Usage

Register the plugin in the Vite configuration and import a JSON file as `import './app.typography.json?ui-typography'` from the application entry. The file uses the [`UiTypographyProfile`](../types/UiTypographyProfile.md) format. TypeScript applications can include the `@uninterface/uninterface/vite/client` declarations. An invalid file reports a build or dev error naming the profile. [Setup and example](../../guides/typography.md#customize-fonts-with-a-profile)

## Observable verification

Edit a profile value while a dev page and a form draft are open. Verify that the computed font updates and the form retains focus and input. Build for production and inspect the emitted CSS for the same stack.
