# Theme measurements

Use a [catalogue measurement](../api/types/UiThemeMeasurements.md) when a layout needs a concrete length that the theme can choose. An icon rail is one example. The theme supplies an outer width suited to its navigation rows, and a region layout can use it as a snap point.

```ts
const railSize = useUiThemeMeasurement('navigation-rail-inline-size')
const resizeBoundaries = computed(() => [{
  between: ['start', 'main'] as const,
  label: 'Sidebar and workspace',
  snap: {
    region: 'start' as const,
    points: [{ key: 'rail', size: railSize.value, label: 'Navigation rail' }],
    toggleKey: 'rail',
  },
}])
```

In CSS, the same value is available as `var(--uninterface-measure-navigation-rail-inline-size)`. The prefix `--uninterface-measure-` identifies public catalogue properties. The suffix is the Vue key, named for the role and dimension. Use logical axes where the dimension has an inline or block direction. The catalogue defines each measurement's role, allowed units and fallback.

A control next to the rail can match the default navigation artwork. Read
the measurement in setup and pass it to the [`UiIcon`](../api/components/UiIcon.md)
in the control's icon slot:

```vue
<script setup lang="ts">
import { UiButton, UiIcon, useUiThemeMeasurement } from '@uninterface/uninterface'

const railIconSize = useUiThemeMeasurement('navigation-rail-icon-size')
</script>

<template>
  <UiButton variant="icon">
    <template #icon>
      <UiIcon name="email" :size="railIconSize" />
    </template>
    Account
  </UiButton>
</template>
```

The rail reads `--uninterface-measure-navigation-rail-icon-size` for its
default icon box. The button and navigation entries each own their click
target dimensions. Choose a rail width that accommodates both when overriding
the icon size.

## Supplying values

Core resolves values in order from catalogue fallbacks to backend integration defaults to the application's `measurements` option. For example, `createUiApplication(App, { measurements: { 'navigation-rail-inline-size': '4.5rem' } })` changes the rail for that application. A Vue ref or getter can supply a reactive override map. Use that option when the change should reach both Vue and CSS. Direct CSS declarations only affect the CSS cascade.

Core projects the values onto the application mount element and the surfaces registered by its shared modal and popup helpers. An application-authored Teleport outside these hosts can bind CSS variables using `app.ui.measurementStyles` if it needs them. Projection leaves document-level styles alone. A server renderer can serialize `app.ui.measurementStyles` as CSS declarations on the app host and use matching measurement options during hydration. The stock responsive controls still own live measurements such as the space available inside a pane.

Verify a theme override through Vue and CSS, including a popup rendered outside the mount element. Change the rail width while snapped and confirm the active point stays selected when it still fits and can restore the prior split. When mounting independent applications, verify their measurements remain local to their hosts and surfaces.

Change the rail icon measurement and compare the artwork boxes of a default
rail entry and an adjacent control using the Vue value. Check that a custom
icon with an explicit size keeps its box and the labelled menu keeps its own
default icon sizing.
