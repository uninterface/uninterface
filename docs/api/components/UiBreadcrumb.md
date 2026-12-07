# UiBreadcrumb

Manual breadcrumb declaration. Import from `@uninterface/uninterface` in an application initialized by createUiApplication.

## API

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Prevents navigation from this step. |
| `href` | `string` | Omitted | Destination for a manual step. |
| `binding` | `UiLinkBinding` | Omitted | Navigation binding for a manual step. Supply one destination route. |
| `zOrder` | `UiZOrder` | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Supplies the noninteractive label projected by UiBreadcrumbs. |

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported link listeners | Step link projected by UiBreadcrumbs | Current and disabled steps have no navigation behavior. |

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

`zOrder?: UiZOrder` describes outward stacking. The declaration host projects this identity onto its rendered tab or breadcrumb target. See [dynamic stacking](../../guides/dynamic-z-order.md) for scope, lifetime, pending refs and observable overlap checks. Core owns order; the backend owns rendering targets.

Declaration refs expose a stable stacking identity (`zHandle`), not a mounted component DOM API. Their ordering parent/layer belongs to the declaration host and cannot be overridden.
