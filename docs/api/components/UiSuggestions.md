# UiSuggestions

Search candidate surface. Use in an application initialized by createUiApplication.

## API

### Import

```ts
import { UiSuggestions } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiSearchBinding`](../types/UiSearchBinding.md)`<T>` | Required | Search binding and candidate acceptance authority. |
| `engagement` | `((value: boolean) => void)` | Omitted | Optional callback reporting popup engagement to the host. |
| `disabled` | `boolean` | `false` | Disables suggestion interaction. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `host` | `{ host: Record<string, unknown>; }` | Required editor host. Forward host bindings to one text editor. |
| `suggestion` | `{ item: T; label: string; active: boolean; disabled: boolean; labelParts: { text: string; matched: boolean }[] }` | Custom content inside an option. Default label content emphasizes match ranges. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `accept` | `(item: T)` | Reports an enabled, current candidate after the binding verifies eligibility. The host owner applies the item. |
| `load-error` | `(error: Error, context:` [`UiSearchLoadErrorContext`](../types/UiSearchLoadErrorContext.md)`)` | Reports each current failed search or refresh on the attached search binding. [`UiSearchLoadErrorContext`](../types/UiSearchLoadErrorContext.md) contains the requested query. [Search recovery](../../guides/search.md#failures-and-retry) |

### Native listeners

None. Forward the scoped host binding to the authored editor for native input, keyboard and focus. Use accept for candidate selection.

### Strategies

None.

## Usage

Use the suggestion slot for content such as a name and record code. Keep interactive elements outside it. The backend supplies the option container, accessible name from `label`, and selection interaction.

Optional `engagement?: (value: boolean) => void` reports owned-popup engagement to a composing editor. Connect it to that editor's participation handle when suggestions belong to a shared control frame; it does not own query state or validation. Backend integration must release engagement on closure, deactivation and disposal. See [control-frame participation](../../guides/control-frames.md).

```vue
<UiSuggestions :binding="search.bindings.suggestions" @accept="accept"><template #host="{ host }"><input v-bind="host" aria-label="Search" /></template></UiSuggestions>
```

## Ownership and implementation

The binding owns query and result freshness; the host owner owns its text and accepted value. Backends own popup, active descendant, Arrow/Enter/Escape interaction and IME handling. UiTextInput suggestions and UiSelect search provide integrated ownership.

The included backends size the popup to the editing control and update it while open as the control resizes. Native popup padding, borders and available viewport space can affect the list's usable width.

See the [search candidate surface guide](../../guides/search.md) for setup and composition.

## Observable verification

Verify disabled and stale candidates cannot be accepted, Arrow keys preserve editor focus, Enter accepts, Escape closes, and IME composition does not search partial text.

An open list keeps the previous suggestions visible and disables selection while the next query is debouncing or loading. The latest results replace the previous list together. A request still loading after 300 ms shows loading feedback for an initial search or a compact update message beside retained results. Unmodified Enter retries a failed open request. Verify the popup stays dismissed when a pending response completes after Escape.

The empty message describes a query that returned no matches. If text completion found only the text already entered, the popup closes.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.

The suggestion host and its popup have separate stacking registrations. The popup attaches automatically to its owning Surface’s Floating layer.