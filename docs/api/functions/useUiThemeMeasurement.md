# useUiThemeMeasurement

Read a named [theme measurement](../types/UiThemeMeasurements.md) from the current Vue application. Call during Vue setup.

## API

### Import

```ts
import { useUiThemeMeasurement } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiThemeMeasurements } from '@uninterface/uninterface'
import type { ComputedRef } from 'vue'

export declare function useUiThemeMeasurement<
  Key extends keyof UiThemeMeasurements,
>(name: Key): ComputedRef<UiThemeMeasurements[Key]>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `Key` | Name from the theme measurement catalogue. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `name` | `Key` | Measurement to read for the current Vue application. |

### Returns

| Return value | Meaning |
| --- | --- |
| `import('vue').ComputedRef<`[`UiThemeMeasurements`](../types/UiThemeMeasurements.md)`[Key]>` | A readonly computed measurement using the application's override or the catalogue fallback. |

## Usage

```ts
const railSize = useUiThemeMeasurement('navigation-rail-inline-size')
```

The result is a read-only computed ref with a positive `px` or `rem` length. Read `railSize.value` in a reactive expression such as the computed resize boundaries for a [`UiRegionLayout`](../components/UiRegionLayout.md). The ref updates when application measurement overrides change. An ordinary Vue application without the Uninterface installation reads the catalogue fallback. Unknown names fail.

The `theme.measurements.v1` capability covers the built-in catalogue, its Vue access and CSS projection in applications set up through [createUiApplication](createUiApplication.md). See [theme measurements](../../guides/theme-measurements.md) for application setup, CSS naming and verification.
