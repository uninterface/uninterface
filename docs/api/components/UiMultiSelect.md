# UiMultiSelect

Edits membership in several choices through one field.  Raw input is a duplicate-free `string[]`, including an empty array for no selection. A field codec translates the complete array to business values. UiSelect remains single-value; this component has its own backend capability and module.

## API

### Import

```ts
import { UiMultiSelect } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `control` | [`UiEntryControl`](../types/UiEntryControl.md)`<P>` | Required | Business-owned static/asynchronous candidate source with optional typed item payloads |
| `disabled` | `boolean` | `false` | Additional availability restriction |
| `autoLoad` | `boolean` | `true` | Load initially and when the source or enabled auto-load setting changes |
| `placeholder` | `string` | Omitted | Optional empty display hint for collapsed presentations; native multiple listboxes do not display a placeholder |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `option` | `{ key: string; label: string; payload: P \| undefined; } & { selected: boolean; disabled: boolean; }` | Replaces candidate content where supported. The option keeps its selection interaction and accessible name. |
| `value` | `{ key: string; label: string; payload: P \| undefined; }` | Replaces each displayed selected value where supported. The entry label supplies the default. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `selection-change` | `(keys: readonly string[], previousKeys: readonly string[])` | Reports an eligible picker change or integrated clear once, after writing the draft and before the explicit validation request. The arrays are independent snapshots. An already checked field can start its automatic check inside the write. External assignments and unchanged membership do not emit. [Authoring example](../../guides/menus-and-choices.md#react-to-a-user-selection) |
| `load-error` | `(error: Error, context:` [`UiBranchLoadErrorContext`](../types/UiBranchLoadErrorContext.md)`)` | Reports each current failed load or refresh of the attached source, including programmatic operations. [`UiBranchLoadErrorContext`](../types/UiBranchLoadErrorContext.md) carries the parent key when a branch failed. The root context is empty. [Owner observation](../../guides/loading.md#handle-failed-source-attempts) |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Native mode | Select element | Focus and blur deliver the original FocusEvent. |
| Composite mode | Picker trigger or combobox input | Focus and blur deliver the original FocusEvent. Popup and integrated clear use separate targets. Use selection-change to observe a draft change across modes. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../strategies/uiControlSize.md) | `selection-editor` | The backend resolves supported sizes and uses its default when no eligible request applies. Labels and feedback follow the owning [`UiField`](UiField.md#strategies). |

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Addresses the current mounted target. A missing, disabled or unattainable target returns `false`. See [focus results](../../guides/controls.md#focus). |

## Usage

Compact UiMultiSelect picker presentations are [input-styled controls](../../contracts/input-styled-controls.md). Selected values may wrap within the shared input surface. A bounded native multiple listbox is also supported; consult backend documentation rather than assuming a compact picker.

```vue
<UiField :field="channels" label="Notification channels">
  <UiMultiSelect :control="channelEntries" />
</UiField>
```

The field owns input and validation. Use [`selection-change`](#events) to observe an eligible user change. A template ref exposes `focus(): Promise<boolean | null>` using the common focus contract. Attributes/listeners target the actual editor. Backend presentation is a compact composite picker, or a bounded native multiple listbox where documented by the selected backend. Clearing is integrated into the field footprint, without a separate action row. Interaction styling and selected-value treatment remain backend-owned. See the [presentation and testing guidance](../../guides/multiple-selection.md#backend-presentation-and-testing).

Native `@focus` and `@blur` observe focus entering and leaving that editor.
A composite picker may transfer focus between its trigger and its choices.
Read the field state to observe membership changes across backends.

Vue can infer the focus handle with `useTemplateRef`. For an explicitly typed ref, use `ref<InstanceType<typeof UiMultiSelect>>()`.

A single level of grouped entries is supported; separators are omitted, while submenus and nested groups are errors. Entry selection scopes cannot compete with the field. Keys may be empty strings; they are not cancellation or placeholder sentinels.

## Custom option and selected-value content

Supply either slot independently. The entry control's item definition supplies `payload`, including the last known payload for a retained key. Unknown keys have no payload. The field still holds only the array of keys. The resolved display `label` includes unavailable wording for retained choices when applicable. Use passive slot content and keep the entry label meaningful. The backend uses it for accessible identification and text fallback, and owns the selected tags, wrapping, and collapsed summaries.

Using either slot requires `input.select.multiple.v2`. Backends can independently declare `input.select.multiple.rich-option.v1` and `input.select.multiple.rich-value.v1` when they render the corresponding slot. A backend can use the text label on either surface under the v2 contract.

## Field behavior

Selection survives source refresh, failure and missing candidates. Last known labels or raw keys identify retained selections. When a ready result omits a selected key, the retained choice appears at the end, stays selected, and can be deselected individually. The default display and the `label` passed to a custom slot include localized “Not in current choices”. A slot controls its visible content and can render that label to show the wording. The source omission does not automatically invalidate the field. Loading and failure do not establish absence.

While a source is not ready, candidate changes and clear are blocked; the current values remain visible. A ready disabled choice cannot be newly selected or directly removed. Clear removes editable memberships and preserves loaded disabled memberships. When only locked selections remain, clear is disabled. Source repair/removal policy remains explicit; a key absent from ready results is removable even if an earlier result described it as disabled. Business validation decides whether retained values are still acceptable, and enforces minimum/maximum membership.

Each eligible edit calls field.set then validates. Removal preserves surviving order and appends new keys; membership has set meaning. Configure `inputEquals` when reordering should not mark the field dirty. Selection intent starts an idle source. Opening again after a failed attempt retries. An application can also recover through the source. Source status and field errors remain distinct. See the [multiple selection guide](../../guides/multiple-selection.md).

Core owns raw-value checks, eligibility guards, codec/validation flow and retention. Backend views own naming, descriptions, focus, visible source state and native multi-selection interaction. Requires `input.select.multiple.v1` and `control.focus.v1`. Verify codecs, empty/special keys, disabled retention, missing-value repair, clear, pending/error/retry, reset and keyboard operation on the selected backend.

An open composite picker handles Escape by closing its choices and returning
focus to its trigger. A later Escape follows the enclosing overlay's dismissal
policy. A native multiple listbox presents choices inline. See the
[frame contract](../../contracts/frame.md#modal-run-contract).

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
