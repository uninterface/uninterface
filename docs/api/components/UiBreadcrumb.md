# UiBreadcrumb

Manual breadcrumb declaration. Use in an application initialized by createUiApplication.

## API

### Import

```ts
import { UiBreadcrumb } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Prevents navigation from this step. |
| `href` | `string` | Omitted | Destination for a manual step. |
| `binding` | [`UiLinkBinding`](../types/UiLinkBinding.md) | Omitted | Navigation binding for a manual step. Supply one destination route. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Supplies the noninteractive label projected by [`UiBreadcrumbs`](UiBreadcrumbs.md). |

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported link listeners | Step link projected by [`UiBreadcrumbs`](UiBreadcrumbs.md) | Current and disabled steps have no navigation behavior. |

### Strategies

None.

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `zHandle` | [`UiZHandle`](../types/UiZHandle.md) | The projected declaration exposes its stacking handle while owned by the host. [Stacking identity](../../guides/dynamic-z-order.md) |

## Usage

Only valid directly inside UiBreadcrumbs. Optional `href?: string`, `binding?: UiLinkBinding`, and `disabled?: boolean`. Default slot provides noninteractive label content. Give repeated declarations stable Vue keys.

```vue
<UiBreadcrumb href="/records">Records</UiBreadcrumb>
```

## Ownership and implementation

The parent interprets this logical declaration. It does not mount a second view; The backend supplies preceding-item navigation with its native breadcrumb presentation. Omit both href and binding for a non-link ancestor, such as a grouping with no destination. It renders as plain text without a tab stop. The final declaration always becomes current-page text.

See the [manual breadcrumb declaration guide](../../guides/navigation-and-tooltips.md) for setup and composition.

## Observable verification

Verify declaration order, current-page text, and an explicit error outside UiBreadcrumbs.

## Stacking

The breadcrumb declaration projects `zOrder` onto its rendered target. See [dynamic stacking](../../guides/dynamic-z-order.md) for scope and lifetime.

The declaration ref exposes a stable `zHandle` in its host-owned layer. See [stacking ownership](../../contracts/dynamic-z-order.md#ownership-and-scope).