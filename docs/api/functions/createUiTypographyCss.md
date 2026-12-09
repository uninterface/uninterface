# createUiTypographyCss

Generate stylesheet rules from an application font profile or backend preset.

## API

### Import

```ts
import { createUiTypographyCss } from '@uninterface/uninterface/vite'
```

### Declaration

```ts
import type { UiTypographyProfile } from '@uninterface/uninterface/vite'

export declare function createUiTypographyCss(profile: UiTypographyProfile): string
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `profile` | [`UiTypographyProfile`](../types/UiTypographyProfile.md) | Default and language-specific family stacks and the choice of preset or override. |

### Returns

| Return value | Meaning |
| --- | --- |
| `string` | Stylesheet text ready to write as CSS. A profile with no stacks returns an empty string. |

## Usage

Use the default override mode for applications. Use `mode: 'preset'` when generating a backend's `font.css`. The function runs in a Node build script and makes no file changes. It raises `TypeError` for invalid profiles, such as empty stacks, duplicate language ranges or insertion points missing from the default stack. The application owns any font assets and their licensing and delivery.

```ts
import { writeFile } from 'node:fs/promises'
import { createUiTypographyCss } from '@uninterface/uninterface/vite'

const css = createUiTypographyCss({
  mode: 'preset',
  text: ['system-ui', 'sans-serif'],
  languages: {
    ja: {
      text: { before: 'sans-serif', families: ['Noto Sans CJK JP'] },
    },
  },
})
await writeFile('font.css', css)
```

## Observable verification

Import the resulting stylesheet with the backend stylesheet. Verify the computed text and monospace stacks on nested and teleported language scopes. Check that the generated profile introduces no font requests. [Typography setup](../../guides/typography.md#customize-fonts-with-a-profile)
