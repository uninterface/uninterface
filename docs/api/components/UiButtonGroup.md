# UiButtonGroup

Present related [`UiButton`](UiButton.md) actions and [`UiToggleButton`](UiToggleButton.md) modes as one named, joined group. Each button keeps its own state and activation.

## API

### Import

```ts
import { UiButtonGroup } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `aria-label` | `string` | Required | Nonempty localized accessible name for the group. Adds no visible caption. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Join the buttons in a row or a column, preserving source order. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward [stacking](../../guides/dynamic-z-order.md) identity. |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Supply related buttons, toggles, or a mix of both. Keep them adjacent without layout or DOM wrappers. Conditional and repeated buttons are supported. |

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Standard DOM listeners | Named group | Observe events that reach the group. The group does not intercept activation or handle arrow keys. |

### Strategies

None.

## Usage

The `button-group` strategy node leaves size and action treatment to its children. Group geometry takes precedence over individual [button width](../strategies/uiButtonWidth.md) requests. [Layout density](../strategies/uiLayoutDensity.md) can change the space around a group in a layout. The backend owns joins inside it.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { UiButton, UiButtonGroup, UiToggleButton } from '@uninterface/uninterface'

const bold = ref(false)
const italic = ref(false)
function clearFormatting() {
  bold.value = italic.value = false
}
</script>

<template>
  <UiButtonGroup aria-label="Text formatting">
    <UiToggleButton v-model="bold">Bold</UiToggleButton>
    <UiToggleButton v-model="italic">Italic</UiToggleButton>
    <UiButton
      color="danger"
      variant="outline"
      :disabled="!bold && !italic"
      @click="clearFormatting"
    >
      Clear formatting
    </UiButton>
  </UiButtonGroup>
</template>
```

Tab and Shift+Tab visit available buttons in document order. Each toggle retains its pressed state until its owner updates it. Read-only indicators keep their individual names and skip Tab navigation. The group adds no selection model, toolbar navigation or form behavior. A submit or reset button still uses its own form association.

Use [`UiLayout`](UiLayout.md) for separate actions that can wrap independently. Use [`UiSegmentedSelect`](UiSegmentedSelect.md) for one field value chosen from visible alternatives. For long labels consider a vertical group on small screens with [useUiResponsive](../functions/useUiResponsive.md). An overwide group can scroll within its allocation.

## Backend responsibilities and verification

Require `button.group.v1` alongside the capabilities used by the children. Core rejects a missing or whitespace-only name and unsupported orientations. The backend presents a named group with joined edges, independent visible focus and reachable children in either direction.

Verify that the accessible name follows locale changes without adding visible text. Toggle two modes, clear them with a regular action and change orientation while focused. Check that pending work on one button leaves its neighbors available. In both mixed and all-icon groups, loading an icon-only member must preserve its dimensions and those of its neighbors. See [button actions](../../guides/button-actions.md).
