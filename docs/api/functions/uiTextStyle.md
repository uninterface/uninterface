# uiTextStyle

Apply the returned attributes with Vue's
`v-bind` to an existing native text element. The selected backend supplies the
styles through its ordinary stylesheet. Supplying any option requires
`text.presentation.v1`.

## API

### Import

```ts
import { uiTextStyle } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiTextSize,
  UiTextStyleOptions,
  UiTextWeight,
} from '@uninterface/uninterface'

type UiTextStyleBinding = {
  'data-ui-text-size'?: UiTextSize
  'data-ui-text-weight'?: UiTextWeight
  'data-ui-text-tone'?: UiTextStyleOptions['tone']
  'data-ui-text-clamp'?: ''
  style?: {
    '--uninterface-text-max-lines': number
  }
}

export declare function uiTextStyle(
  options: UiTextStyleOptions,
): UiTextStyleBinding
```

### Behavior

The signature expands the returned attribute shape.

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `options` | [`UiTextStyleOptions`](../types/UiTextStyleOptions.md) | Required options object. Its fields select text size, weight, muted tone and maximum displayed lines. Pass `{}` to request no attributes. |

### Returns

| Return value | Meaning |
| --- | --- |
| Text attribute binding shown above | Attributes and, for clamping, a CSS custom property to bind to a native text element. |

## Usage

```vue
<script setup lang="ts">
import { uiTextStyle } from '@uninterface/uninterface'
</script>

<template>
  <h2 v-bind="uiTextStyle({ size: 2 })">Recent activity</h2>
  <time datetime="2026-11-29" v-bind="uiTextStyle({ size: -2, tone: 'muted' })">
    29 Nov
  </time>
  <p v-bind="uiTextStyle({ tone: 'muted', maxLines: 2 })">
    A preview of a longer description.
  </p>
</template>
```

The options are independent. Omitted options emit no attributes and leave
the usual cascade in effect. An empty object emits no attributes. Invalid
options and active requests without backend support throw. An explicit zero
selects the theme's ordinary size or regular weight. Text size sets font size
and line height. A nested marked element selects its own theme step, while
ordinary unmarked text inherits according to CSS. Heading rank, accessible
names, layout margins, and native interaction follow the underlying element.

Muted uses a secondary readable foreground without changing opacity. Links
retain their link foreground, including when they carry the binding. Use
native `strong` and `em` when the words themselves carry importance or
emphasis. Use weight for a visual distinction such as a sender name.

`maxLines` accepts a positive safe integer, including `1` for a one-line
limit. On a text element with an allocated width, the browser wraps text
and puts an ellipsis at the end of the final visible line only when it
overflows. Short text takes its natural height. The browser recalculates the
cutoff when the available width, text, or typography changes. The full text
remains in the DOM. The clamp changes the element's display formatting, so
give the text its own box and put padding or interactive controls on the
surrounding layout. Use clamped text as a preview where the user can reach the
full content when needed.

## Observable verification

Verify ordered size steps, independent weights and tone, wrapping at enlarged
text settings, ellipsis placement and unclamped reflow, readable contrast
within the selected surface, and preserved native semantics and focus.
See [options](../types/UiTextStyleOptions.md) and
[backend obligations](../backend/presentation.md#native-text-presentation).
