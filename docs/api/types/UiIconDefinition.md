# UiIconDefinition

SVG files are supported through core's optional [createUiIconPlugin](../vite-plugins/createUiIconPlugin.md): import `./icon.svg?ui-icon` and use the result in `component` or `tones`. The loader compiles the asset to an inline Vue component, preserving the same catalogue and backend contract without requiring a Vue wrapper file. A normal SVG URL is not a component.

## API

### Import

```ts
import type { UiIconDefinition } from '@uninterface/uninterface/icons'
```

### Declaration

```ts
import type { UiThemeColor } from '@uninterface/uninterface/theme'
import type { Component } from 'vue'

export interface UiIconDefinition {
  component: Component
  mirrorInRtl?: boolean
  tones?: Readonly<Partial<Record<UiThemeColor, Component>>>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `component` | `Component` | Vue component that draws the icon. |
| `mirrorInRtl` | `boolean` | Optional. Opt in to mirroring for directional icons in right-to-left layouts. |
| `tones` | `Readonly<Partial<Record<`[`UiThemeColor`](UiThemeColor.md)`, Component>>>` | Optional. A multicolor asset may explicitly select authored tone variants. |

## Usage

`{ component: Component; mirrorInRtl?: boolean; tones?: Readonly<Partial<Record<UiThemeColor, Component>>> }` maps semantic identity to scalable artwork. `component` is the default/untinted artwork; optional `tones` selects authored variants for explicit tones, rejecting missing variants. Without a variants map, the backend supplies the requested themed foreground. Multicolor artwork can retain authored colors.

Default mirroring is false. Mark logical directional artwork only; physical directions and ordinary symbols must not flip. Artwork is noninteractive, fits proportionally inside a square, and inherits the enclosing accessibility policy. SVG authors should use viewBox/preserveAspectRatio and avoid fixed external dimensions or embedded focusable actions.

Verification: single override affects both UiIcon and entry rendering; RTL mirrors only marked definitions; omitted tone selects default artwork.
