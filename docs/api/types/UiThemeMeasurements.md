# UiThemeMeasurements

The read-only catalogue of named dimensions available through [useUiThemeMeasurement](../functions/useUiThemeMeasurement.md).  The keys and their units are shared across backends.

## API

### Import

```ts
import type { UiThemeMeasurements } from '@uninterface/uninterface'
```

### Declaration

```ts
type Length = `${number}px` | `${number}rem`

export interface UiThemeMeasurements {
  readonly 'navigation-rail-icon-size': Length
  readonly 'navigation-rail-inline-size': Length
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `navigation-rail-icon-size` | `` `${number}px` \| `${number}rem` `` | Read-only. Side length of the default square icon in an icon-only navigation rail. Adjacent controls can reuse this value to match the rail artwork. Core falls back to `1rem`. |
| `navigation-rail-inline-size` | `` `${number}px` \| `${number}rem` `` | Read-only. Preferred outer inline size for a sidebar hosting an icon-only navigation menu, including room for the menu's own padding and the theme's intended side clearance. |

## Usage

The value is a positive decimal `px` or `rem` length. It expresses a preference. The receiving layout still applies its own available-space checks. Application options and backend integration can supply a partial map. Core provides a fallback for each key omitted by both. Read the effective value with [useUiThemeMeasurement](../functions/useUiThemeMeasurement.md). See [theme measurements](../../guides/theme-measurements.md) for precedence and the CSS name.
