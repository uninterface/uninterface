# useUiThemeMeasurement

Read a named [theme measurement](../types/UiThemeMeasurements.md) from the current Vue application. Import from `@uninterface/uninterface` and call during Vue setup.

```ts
const railSize = useUiThemeMeasurement('navigation-rail-inline-size')
```

The result is a read-only computed ref with a positive `px` or `rem` length. Read `railSize.value` in a reactive expression such as the computed resize boundaries for a [UiRegionLayout](../components/UiRegionLayout.md). The ref updates when application measurement overrides change. An ordinary Vue application without the Uninterface installation reads the catalogue fallback. Unknown names fail.

The `theme.measurements.v1` capability covers the built-in catalogue, its Vue access and CSS projection in applications set up through [createUiApplication](createUiApplication.md). See [theme measurements](../../guides/theme-measurements.md) for application setup, CSS naming and verification.
