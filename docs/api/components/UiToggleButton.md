# UiToggleButton

Turn an independent mode on or off, or display a boolean status with the same presentation. The owner supplies the accepted state. Use [`UiButton`](UiButton.md) for a one-time action and [`UiCheckbox`](UiCheckbox.md) to edit a field in a form.

Use [`UiButtonGroup`](UiButtonGroup.md) to join related buttons while keeping their actions and models independent.

## API

### Import

```ts
import { UiToggleButton } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | Required without a binding | Accepted state. Use `v-model` for immediate local updates. |
| `binding` | [`UiToggleButtonBinding`](../types/UiToggleButtonBinding.md) | Omitted | Reactive state, restrictions, activity and invocation supplied by one owner. |
| `readonly` | `boolean` | `false` | Display the current state without activation or a Tab stop. External updates remain visible. |
| `disabled` | `boolean` | `false` | Additional availability restriction. |
| `loading` | `boolean` | `false` | Show activity and block activation until the owner clears it. Omit with a binding. |
| `allowWhenReadonly` | `boolean` | `false` | Permit a mode compatible with a read-only input frame. The toggle's own readonly, disabled and loading restrictions still apply. |
| `color` | [`UiThemeColor`](../types/UiThemeColor.md) | Backend default | Semantic color for the pressed state. The backend chooses the resting treatment. |
| `iconOnly` | `boolean` | `false` | Hide the label visually while the icon slot has content. The default slot remains the accessible name. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. |

> Choose one owner. A binding excludes local `modelValue`, `@update:model-value` and `loading`. Neither route accepts an activation handler through `@click`.

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Supply a stable label describing the mode, including when the icon is the only visible content. |
| `icon` | None | Decorative artwork. The icon treatment falls back to visible text without artwork. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `update:modelValue` | `(value: boolean)` | One available unbound activation requests the opposite of the accepted value. The owner decides whether and when to publish it. |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Keyboard and pointer listeners | Native button | Observe native events. Core handles activation and reserves the role and pressed state. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../strategies/uiControlSize.md) | `button` | Requests a supported button size. |
| [`uiButtonWidth`](../strategies/uiButtonWidth.md) | `button` | Requests a width for standalone text-labelled buttons. |

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Returns false for a read-only, disabled, loading or missing target. See [focus outcomes](../../guides/controls.md#focus). |

## Usage

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import { UiToggleButton } from '@uninterface/uninterface'

  const bold = ref(false)
</script>

<template>
  <UiToggleButton v-model="bold">Bold</UiToggleButton>
  <p><component :is="bold ? 'strong' : 'span'">Preview</component></p>
  <UiToggleButton readonly :model-value="bold">Bold applied</UiToggleButton>
</template>
```

Supply a stable, localized default label even with `icon-only`. The label becomes visible whenever the icon slot is missing or empty. Whitespace, comments and empty fragments count as empty. For conditional artwork, put `v-if` on the icon in the slot. The toggle cannot inspect what a child component renders internally.

The following example uses a boolean `bookmarked` ref, `UiIcon` and the application icon catalogue.

```vue
<UiToggleButton v-model="bookmarked" icon-only color="primary">
  <template #icon><UiIcon name="bookmark" /></template>
  Bookmark
</UiToggleButton>
```

The backend chooses a pair of resting and pressed treatments. Supplying `variant` is an error. A regional [`uiButtonVariant`](../strategies/uiButtonVariant.md) preference only affects participating action buttons.

For asynchronous changes use `:model-value`, `@update:model-value` and `:loading` or supply a binding. Publish the accepted value on success. Keep the previous value on failure and present feedback. The owner manages pending work, stale results and retries.

While an icon-only toggle loads, a centered activity indicator replaces the artwork. The toggle keeps its dimensions, accessible name and accepted pressed state. You do not need to set an icon size to keep the button stable.

## Implementation obligations

Core supplies independent boolean state and a single request route. The [backend view](../backend/controls.md#uitogglebuttonviewprops) exposes a button with `aria-pressed`, a persistent visual cue and native keyboard behavior. It never submits or resets a form. Read-only indicators expose their name, pressed state and unavailability while remaining legible.

Require `button.toggle.v1`, `actions.v1` and `control.focus.v1`. [Button presentation capabilities](UiButton.md#capability-requirements) apply for color, icon and loading. A toggle binding requires `button.loading.v1` and uses its own invocation contract.

## Acceptance

Activate by pointer, Enter and Space. Check that the label and focus survive state updates and only one request reaches the owner. Change the value externally, then check read-only, pending and disabled states. Verify that a rejected request leaves the prior state visible.
