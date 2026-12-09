# UiIcon

 Requires application icon/localization setup and backend capability `icon.catalogue.v1`.

## API

### Import

```ts
import { UiIcon } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `name` | [`UiIconName`](../types/UiIconName.md) | Required | Required semantic catalogue key. Unknown names throw. |
| `tone` | [`UiThemeColor`](../types/UiThemeColor.md) | Omitted | Optional shared theme role. Unsupported roles/explicit multicolor variants throw. |
| `size` | `string` | Omitted | Side length of the square icon box. Accepts positive decimal values with a lowercase `px`, `em` or `rem` unit, such as `1.5rem`. Omission uses `1em` by default. A themed icon slot can supply its own default size. |
| `ariaLabel` | `string` | Omitted | Localized accessible name for meaningful standalone artwork. Omit for decoration. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

None.

### Events

None.

### Native listeners

None. Attach actions to the named enclosing button or link.

### Strategies

None.

## Usage

Core controls the icon’s role and accessible visibility. Give the enclosing interaction its own name and interaction target.

The named definition is resolved from backend defaults plus setup overrides. Tone omission inherits foreground for monochrome artwork and preserves authored multicolor colors. The backend owns tone realization. Core owns semantic lookup and accessibility. Logical directional definitions may mirror for RTL.

An SVG viewBox scales proportionally to fill as much of the icon box as possible. A square viewBox fills the box. A rectangular viewBox centers along the axis with spare space. For example, a 2:1 viewBox occupies 24 × 12 px in a 24 px square, with 6 px above and below. The parent positions the icon box and sets its spacing relative to other content.

An explicit size requires `icon.size.v1`. Invalid values throw, including zero, negative lengths, unitless numbers, percentages, CSS expressions and values with whitespace. `em` is relative to the icon's computed font size and `rem` is relative to the root font size.

UiMenu/UiNavMenu entry icons use this component unless a custom icon slot is supplied. The [catalogue](../constants/uiIconNames.md) specifies meanings; [icon definitions](../types/UiIconDefinition.md) describe overrides. Native toolkit internal glyphs are outside catalogue override coverage.

Application-owned SVG files can supply artwork through core's [SVG loader](../vite-plugins/createUiIconPlugin.md). Register a `.svg?ui-icon` import in the catalogue and keep the same `name`/`tone` authoring here; no Vue wrapper is required. See [SVG setup](../../guides/localization-and-icons.md#svg-files).

Acceptance: every required name renders on every backend, decorative icons are hidden, meaningful icons expose a name, changing a catalogue mapping changes UiIcon/entry artwork, and unsupported names/tones fail visibly.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
