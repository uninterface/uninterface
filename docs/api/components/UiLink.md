# UiLink

Navigation link. Use in an application initialized by createUiApplication.

## API

### Import

```ts
import { UiLink } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `href` | `string` | Omitted | Destination for a direct link. Supply href or binding. |
| `binding` | [`UiLinkBinding`](../types/UiLinkBinding.md) | Omitted | Navigation owner for a bound link. Supply binding or href. |
| `color` | [`UiThemeColor`](../types/UiThemeColor.md) | Omitted | Requests a semantic link color. |
| `disabled` | `boolean` | `false` | Adds a navigation restriction. |
| `presentation` | `'unstyled'` | Omitted | Selects an unstyled, block-sized link target when specified. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Accessible link label and ordinary content. |
| `icon` | None | Optional artwork alongside the link content. |

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Rendered link or action-link target | Native click, keyboard and auxiliary click listeners address the rendered link or action-link target. Modified clicks retain browser behavior for an active href. Cancellation of ordinary navigation follows the link contract. Role, unavailable state and removal of a disabled destination belong to UiLink. |

### Strategies

None.

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Addresses the current mounted target. A missing, disabled or unattainable target returns `false`. See [focus results](../../guides/controls.md#focus). |

## Usage

Choose `href?: string` or `binding?: UiLinkBinding`, never both. Optional `color?: UiThemeColor` requests semantic color; `disabled?: boolean` adds a restriction. Default slot supplies link content; optional icon slot supplies an icon. Standard anchor attributes, including target and download, are forwarded.

`presentation?: 'unstyled'` gives the content a block-sized link target
with inherited color and no link decoration. This option requires `link.v2`.
Omission uses the backend's ordinary link presentation. An unsupported
presentation reports an error and the view does not render until the request
is valid.
`focus()` requests focus on the actual link and resolves to whether it
received focus. It returns false if the link is disabled or unavailable.

```vue
<UiLink href="/records">Records</UiLink>

<UiLink href="/records/123" presentation="unstyled" aria-labelledby="record-title">
  <UiCard>
    <template #title><h2 id="record-title">Record 123</h2></template>
    Invoice summary
  </UiCard>
</UiLink>
```

## Ownership and implementation

The binding owner handles application navigation. Ordinary same-window activation requests navigation; modifier/new-tab/download behavior stays native. Backends supply real anchor semantics and native link presentation. A disabled destination keeps its accessible name and link role, exposes its unavailable state, and has no active href. Pointer and keyboard activation do not request navigation.

On an enabled native destination, listeners such as `@auxclick.once` observe the browser event on the anchor. An auxiliary click follows the browser's default behavior unless the listener cancels it.

Core checks the anchor's `download` attribute and effective `target` at click
time. An absent or empty target inherits the document's first `<base>` target
when present. An explicit `_self` takes precedence over the document's target.

The `disabled` prop and binding supply availability and `aria-disabled`.
Destination links honor an authored `tabindex` while enabled and disabled.
This lets callers keep an unavailable destination in the keyboard sequence for
inspection. Without an authored value, an enabled destination follows native
anchor tab order and a disabled destination uses `-1`. Application-only action
links use `0` while enabled and `-1` while disabled.
Disabled clicks also skip click handlers authored on the link. On enabled
links, regular and one-time capture handlers run before the binding request.
Use `preventDefault()` to cancel activation. Vue's `.stop` alone stops
propagation and still allows the binding request.
Attributes such as `target`, `download` and `rel` apply while the link has
an active destination. They are restored when that destination is available
again. An application-only binding can activate without those attributes.

For a linked card, place the link where HTML allows flow content and keep
its contents passive. Place separately operable buttons, links, and
checkboxes outside the anchor. An ordinary
`link.v1` link can wrap a passive [`UiCard`](UiCard.md#linked-cards). With
`link.v2`, the nearest enclosed card can display hover, press, visible focus,
disabled and current state with either link presentation. For a bound link,
`binding.current` supplies both the accessible state and the card cue.
Use `aria-current` on direct links to supply both. Declare
`link.v2` in the application requirements when the app depends on those cues.
Core reports an unmet capability for an explicit `link.v2` requirement or
`presentation="unstyled"` on a backend without `link.v2`.

The card's loading mask applies inside the card. If loading also makes the
destination unavailable, pass the same pending value to both components.

```vue
<UiLink :href="recordHref" :disabled="pending" presentation="unstyled">
  <UiCard :loading="pending">Record preview</UiCard>
</UiLink>
```

See the [navigation link guide](../../guides/navigation-and-tooltips.md) for setup and composition.

## Observable verification

Verify modified clicks are not intercepted, disabled links cannot navigate, and current binding state has current-page semantics.
Verify that a disabled destination remains a named, unavailable link and
that it has visible focus if it is keyboard-focusable.
Verify that a passive card inside an ordinary `link.v1` link still opens the
destination, and that explicit `link.v2` requests report a missing capability
on a `link.v1`-only backend.

An entry-navigation binding may omit href for an application-only destination. In that case UiLink exposes button semantics with Enter/Space activation and no invented URL. Native link operations require an href.
An empty `href` string, supplied directly or through a binding, is a relative
destination that the browser resolves against the document's base URL.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
