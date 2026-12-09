# UiIndicator

A compact, passive marker for a state or count. Use in an application initialized by
[`createUiApplication`](../../getting-started.md).

## API

### Import

```ts
import { UiIndicator } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiIndicatorBinding`](../types/UiIndicatorBinding.md) | Omitted | Owns the marker’s visible state, count and description. Omit local `count` and `label` when bound. |
| `count` | `number` | Omitted | Nonnegative safe integer. Zero hides the marker. Omission presents a dot. |
| `max` | `number` | Omitted | Positive safe integer. A larger count is displayed as the localized maximum followed by +. |
| `visible` | `boolean` | `true` | False hides the marker, including one supplied by the binding. |
| `placement` | `'top-end' \| 'top-start' \| 'bottom-start' \| 'bottom-end'` | `'top-end'` | Logical corner of the host. |
| `color` | [`UiThemeColor`](../types/UiThemeColor.md) | Binding or backend default | Semantic color request for the marker. |
| `label` | `string` | Localized count when present | Optional description in standalone mode. Omission uses the exact count when present. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `host` | `{ descriptionId?: string; }` | Optional host for an attached marker. Forward descriptionId when present. Omit the slot for a standalone marker. |

### Events

None.

### Native listeners

None. Attach listeners to the interactive element authored in the host slot.

### Strategies

None.

## Usage

See [Props](#props) for count, placement and visibility and [Slots](#slots) for naming the host.

## Validation

`UiIndicator` throws a render error for a count or cap outside the ranges
above. The count rule also applies to values supplied by a binding. Providing
a binding together with a local `count` or `label` throws, including when the
marker is hidden. Use local `visible` to suppress the marker or local `color`
to override its semantic color.

## Placement and accessible meaning

Without a host the marker aligns with the surrounding text. An attached dot
sits slightly inside the chosen corner so it meets a rounded host. Standard
attributes such as `id` and `dir` target the wrapper. An inline dot with a
label can contribute text to a surrounding link's accessible name through
that ID. Supply visible wording when different states use identical dots
differentiated by color.

The wrapper inherits the surrounding direction. Use the HTML `dir` attribute
on `UiIndicator` or a common ancestor to change the direction of the whole
attachment. A `dir` on the slotted button controls the button and its content.

When the host already has descriptions, include the indicator's ID alongside
its existing IDs. The description ID stays stable during updates and becomes
undefined while the marker is hidden. The host remains the focus and
activation target. The marker does not make live announcements. Attachment
respects the containing layout's clipping.

## Attach a bound unread count

In `App.vue`, the application owns the unread count and the action that changes
it. The binding reads the count and its translated description through reactive
getters. In English, the button shows `99+` and has the accessible description
“Unread notifications: 137”. Activating the button clears both the marker and
its description.

```vue
<script setup lang="ts">
  import {
    UiButton,
    UiIndicator,
    useUiI18n,
    type UiIndicatorBinding,
  } from '@uninterface/uninterface'
  import { ref } from 'vue'

  const { t } = useUiI18n<'markAllRead' | 'unreadCount'>('notifications')
  const unreadCount = ref(137)
  const unread: UiIndicatorBinding = {
    target: 'indicator',
    visible: true,
    get count() {
      return unreadCount.value
    },
    get label() {
      return t('unreadCount', { count: unreadCount.value })
    },
  }
</script>

<template>
  <UiIndicator
    :binding="unread"
    :max="99"
  >
    <template #host="{ descriptionId }">
      <UiButton
        :aria-describedby="descriptionId"
        @click="unreadCount = 0"
      >
        {{ t('markAllRead') }}
      </UiButton>
    </template>
  </UiIndicator>
</template>
```

Register the `notifications` resources in your application entry point. Add
message packs for the languages your application supports.
[Localization setup](../../guides/localization-and-icons.md#setup-and-language-selection)

```ts
import '@uninterface/backend/style.css'
import { createUiApplication } from '@uninterface/uninterface/setup'
import App from './App.vue'

const app = createUiApplication(App, {
  i18n: {
    locale: 'en',
    resources: {
      notifications: {
        resources: {
          en: {
            markAllRead: 'Mark all as read',
            unreadCount: ({ params, number }) =>
              `Unread notifications: ${number(Number(params.count))}`,
          },
        },
      },
    },
  },
})
await app.ui.ready
app.mount('#app')
```

## Backend requirements and verification

Requires `indicator.v1`. Core resolves bindings and formats counts.
Backends own markup, styling, and attachment. Verify both placements with
dots and counts, zero and capped states, directional corners, theme contrast,
keyboard activation, retained focus and changing descriptions. See
[`UiIndicatorBinding`](../types/UiIndicatorBinding.md) and [stacking](../../guides/dynamic-z-order.md)
for `zOrder`.
