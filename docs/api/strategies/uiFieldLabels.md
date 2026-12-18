# uiFieldLabels

<a name="purpose"></a>

Controls the visibility and placement of field labels while preserving their accessible names.

<a name="api-and-values"></a>

## API

### Import

```ts
import { uiFieldLabels } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiStrategyFactory } from '@uninterface/uninterface'

export declare const uiFieldLabels: UiStrategyFactory<
  'show' | 'above' | 'beside' | 'beside-far' | 'beside-near' | 'floating' | 'hidden'
>
```

[Shared strategy factory signature](../types/UiStrategyFactory.md#api)

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `value` | `'show' \| 'above' \| 'beside' \| 'beside-far' \| 'beside-near' \| 'floating' \| 'hidden'` | Required. The [visibility or placement](#accepted-values) to request for ordinary field labels. Invalid values throw. |
| `options` | `{ scope?:` [`UiStrategyScope`](../types/UiStrategyScope.md) `}` | Optional. Limits the declaration by target, logical depth, or boundary. Omit it to use the attachment's logical scope. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiStrategyDeclaration`](../types/UiStrategyDeclaration.md) | An immutable declaration to pass to [`UiStrategy.use`](../components/UiStrategy.md#props). |

### Accepted values

| Value | Meaning |
| --- | --- |
| `show` | Show the label using the backend’s default visible placement. |
| `above` | Place it above the editor. |
| `beside` | Place it beside the editor using backend alignment. |
| `beside-far` | Beside, with text aligned away from the editor. |
| `beside-near` | Beside, with text aligned toward the editor. |
| `floating` | Integrate the label with the control surface; raise it on focus or when populated, retaining it after entry. |
| `hidden` | Hide the label visually while retaining its accessible name. |

### Scope and resolution

[`UiField`](../components/UiField.md#strategies) consumes this strategy at the `field` target.
Block `uiFieldLabels` to stop incoming contributions from this family. Block
[`uiFieldLabelsQuery`](../constants/uiFieldLabelsQuery.md) to stop all incoming contributions to
label placement. Competing requests must agree on their original values before fallback.
Conflicts leave the backend default in effect. [Shared strategy contract](../../contracts/strategy.md)

#### Recommended default

Use `show` to request visible labels in the backend's preferred location. Omission lets the
backend choose its ordinary treatment. An explicit `show` keeps the label visible even when
that ordinary treatment would hide it.

#### Fallback relationships

Use these generalization paths only when the requested detail is unsupported:

- `beside-near → beside → show`
- `beside-far → beside → show`
- `above → show`
- `floating → show`

`show` and `hidden` are terminal visibility choices for ordinary fields. `show` selects the
backend's default visible treatment. Far and near describe alignment inside the label area.
Ordinary form-label columns may stack on narrow screens. Backend references document concrete
support. [Support and fallback contract](../../contracts/strategy.md#common-vocabulary-and-support)

#### Checkable-control rule

Checkable labels and radio/checkbox-group titles stay visible, including under `hidden`.
[uiCheckablePresentation](uiCheckablePresentation.md) owns their arrangement. Its default
`adapt` uses the effective ordinary label placement after resolving defaults and fallback.
Effective beside placement selects control alignment. Other placements, including integrated
labels, select flushed presentation. Option labels stay beside their controls. The explicit
separated arrangement puts a standalone checkbox or switch label, or a group title, in the label
area. [Checkable label principles](../../guides/design-principles.md#checkable-control-labels)

## Usage

In an existing Uninterface application, wrap the contact details in `UiStrategy` to request
beside placement for the fields in that section.

```vue
<script setup lang="ts">
import {
  createUiFieldControl,
  UiField,
  uiFieldLabels,
  UiStrategy,
  UiTextInput,
} from '@uninterface/uninterface'

const email = createUiFieldControl('')
const contactLabels = uiFieldLabels('beside', { scope: { targets: ['field'] } })
</script>

<template>
  <UiStrategy :use="contactLabels">
    <UiField :field="email" label="Email address">
      <UiTextInput autocomplete="email" />
    </UiField>
  </UiStrategy>
</template>
```

Fields outside the wrapper keep their usual label policy. When using `hidden`, provide enough
visible context to understand the field and keep its associated label. Use placeholder text for
hints. [Strategy guide](../../guides/strategies.md)

<a name="use-and-implementation-responsibility"></a>

## Implementation responsibility

Near/far alignment support is backend-global. Do not honor near for some
participating field labels/group titles while falling back to far for others
under the same strategy request. General beside selects the backend's near/far
alignment; when equivalent to an explicit alignment, the same field/context
must retain its arrangement and spacing. This is independent of checkable-mode
selection. Backend documentation owns concrete mappings and remaining
implementation gaps; the rule alone does not establish current conformance.

Resolve omission, show, beside and unsupported placement before rendering.
Beside must become either beside-near or beside-far using the backend's current
default. Unsupported detail follows the fallback relationships until a concrete
supported treatment is selected; show is not the end of resolution. Rendering
uses that treatment exclusively, with the same native integration and geometry
as an equivalent explicit request. Preserve original requests during agreement.

Backends own concrete markup, native integration, theme and fulfillment. Preserve business
state, control state, and accessibility when presentation changes.

<a name="verification"></a>

## Observable verification

Verify each supported placement and fallback, including checkable visibility. Check that
`show` follows the backend's visible placement and `hidden` preserves accessible names.
Change the strategy reactively and verify that the existing editor, draft, and focus are retained.
