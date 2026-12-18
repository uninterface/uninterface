# UiSelect

Chooses one string editing value from a shared static or asynchronous entry control.
Place it inside `UiField` with application localization installed.
Requires `input.select.single.v1` and `input.select.source.v1`.

## API

### Import

```ts
import { UiSelect } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `control` | [`UiEntryControl`](../types/UiEntryControl.md)`<P>` | Required when using ordinary choices | Business-owned static or asynchronous entry source. |
| `search` | [`UiSearchBinding`](../types/UiSearchBinding.md)`<any>` | Required when using query-driven suggestions | Query-driven candidate source. |
| `placeholder` | `string` | Omitted | Optional empty-value hint. |
| `autoLoad` | `boolean` | `true` | Loads ordinary entries initially and when the source or auto-load setting changes. |
| `disabled` | `boolean` | `false` | Adds a local availability restriction. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

> **Source selection.** `control` and `search` are mutually exclusive. Supply exactly one.

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `option` | `{ key: string; label: string; payload: P \| undefined; } & { selected: boolean; disabled: boolean; }` | Requires `control` and `input.select.single.v2`. Replaces candidate content while retaining the accessible entry label and interaction. See [rich rendering and label fallback](#custom-option-and-selected-value-content). |
| `value` | `{ key: string; label: string; payload: P \| undefined; }` | Requires `control` and `input.select.single.v2`. Replaces the closed picker's selected content, including retained choices. See [rich rendering and label fallback](#custom-option-and-selected-value-content). |
| `suggestion` | `{ item: any; label: string; active: boolean; disabled: boolean; labelParts: { text: string; matched: boolean }[] }` | Replaces candidate content in searchable mode. Default wording highlights match ranges where supplied. |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `selection-change` | `(key: string, previousKey: string)` | Reports an eligible change from picker or search acceptance once, after writing the field draft and before the explicit validation request. An already checked field can start its automatic check inside the write. External assignments, unchanged choices and search typing do not emit. [Authoring example](../../guides/menus-and-choices.md#react-to-a-user-selection) |
| `load-error` | `(error: Error, context:` [`UiBranchLoadErrorContext`](../types/UiBranchLoadErrorContext.md) `\|` [`UiSearchLoadErrorContext`](../types/UiSearchLoadErrorContext.md)`)` | Reports each current failed attached-source attempt. Use [`UiBranchLoadErrorContext`](../types/UiBranchLoadErrorContext.md) for entry mode and [`UiSearchLoadErrorContext`](../types/UiSearchLoadErrorContext.md) for searchable mode. Test for `query` in the context when one handler covers both. [Owner observation](../../guides/loading.md#handle-failed-source-attempts) |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Native mode | Select element | Focus and blur deliver the original FocusEvent. |
| Composite mode | Picker trigger or combobox editor | Focus and blur deliver the original FocusEvent. Popup DOM and toolkit-specific change payloads have their own routes. |
| Search mode | Text input | Use selection-change for draft choices across modes. Core and the adapter own role, availability and generated associations. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../strategies/uiControlSize.md) | `selection-editor` | The backend resolves supported sizes and uses its default when no eligible request applies. Labels and feedback follow the owning [`UiField`](UiField.md#strategies). |

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Focuses the mounted picker and leaves it closed. Returns `false` if the target is missing, disabled or unattainable. See [focus results](../../guides/controls.md#focus). |

### Candidate presentation by source state

| Source state | Candidate presentation |
| --- | --- |
| Idle | Nonselectable “Entries not loaded.” status |
| Loading or refreshing | Backend-native loading presentation; “Loading entries…” is the fallback for manual presentation |
| Error | Nonselectable “Entries could not be loaded.” status |
| Ready with no candidates and an empty entry query | Nonselectable “No entries available.” status |
| Ready with no candidates and a nonempty entry query | Nonselectable “No matching items.” status |
| Ready with candidates | Supplied choices; placeholder remains hidden |

## Usage

UiSelect is an [input-styled control](../../contracts/input-styled-controls.md), including when using a search binding. Its closed surface follows the shared field placement, input-frame and focus agreement; the candidate popup keeps its selection-specific behavior. The backend owns this look and feel without business-side CSS.

```ts
const categories = createUiEntryControl([
  { key: 'services', label: 'Services' },
  { key: 'supplies', label: 'Supplies' },
])
```

```vue
<UiField :field="form.fields.category" label="Category" required>
  <UiSelect :control="categories" placeholder="Choose a category" />
</UiField>
```

The placeholder labels an empty display, with no selectable clear action. A native picker uses a hidden, disabled option for it. Without a placeholder the display is blank. A ready, explicit empty-string entry takes precedence. A selected key uses its current candidate label, then its retained description, then the raw key. The field owns selection and validation. Use a string editing value and map it through the field codec as needed. Candidate entries must be independent of entry-control selection scopes.

`autoLoad?: boolean` defaults to true and requests the initial entry load. Set `:auto-load="false"` to defer it until the user attempts selection or the application calls `control.load()`. An eligible picker activation starts an idle source. After failure, renewed eligible activation retries through `control.refresh()`. A composite picker requests the read when it opens. A native picker uses primary pointer activation or eligible selection keys. Focus alone leaves the source state as it is. Turning `autoLoad` on or replacing the control while it is on requests loading through the same cached operation. Existing requests continue when `autoLoad` is turned off.

The messages shown for each [source state](#candidate-presentation-by-source-state) are English defaults supplied through application localization. Loading presentation, including its text or indicator, belongs to the backend: a toolkit's native loading UI and localization take precedence over the fallback `entriesLoading` message. Providing a core default does not make it business-authored wording or require visible loading text. The select stays enabled and openable unless its effective disabled state prevents interaction. The collapsed display always shows the selected label or placeholder. Source state appears as nonselectable content inside the opened picker, using disabled options for native selects or toolkit loading/status areas for composite pickers; they never become the field value or replace its selected label. When results are unavailable, the collapsed value remains independent of the source-status area. Native selects use a hidden disabled value-preserving option. Cached alternatives cannot be chosen during idle/loading/refreshing/failure.

Known selected descriptions survive refresh, clear and search even when absent from results. Absence does not clear or invalidate the field; business rules decide validity. A retained absent choice is hidden in the candidate list and still supplies the collapsed label. Source failure is separate from field invalidity. The application can provide an explicit Retry action that calls `control.refresh()`. A visually hidden status region uses polite live updates in ordinary source states. Failure disables those live updates and remains available as a description for the picker. Use [`load-error`](#events) or the source subscription when the application needs to announce a failure. Native popup rendering and live updates depend on the browser's native picker and require browser acceptance checks.

`control.clear()` unloads candidates, invalidates pending requests and retains selection descriptions; it does not clear the field. Opening after clear loads again, including when autoLoad is enabled, without an immediate reload caused by clearing itself. The business owns control disposal.

Backends may render a native single select or a composite picker while fulfilling the same selection and source-state contract. One level of group labels, disabled items and asynchronous sources are supported. Entry render functions and icons use the entry's text label in the default picker. Separators are omitted. Submenus and nested groups are rejected. A business search control may call the entry control's search method independently.

Vue can infer the [focus handle](#template-refs) with `useTemplateRef`. For an explicitly typed ref, use `ref<InstanceType<typeof UiSelect>>()`. Keep reserved field bindings intact. Core awaits field.set and validate after eligible changes, and validates on blur. Backends implement field naming, feedback, native keyboard behavior, disabled and busy states, and source status.

Native `@focus` and `@blur` observe focus entering and leaving the selection
target. A composite picker may transfer focus between its trigger and its
choices. Read the field state to observe selection changes across backends.

The selector accepts one entry key. Attributes such as `clearable`, `multiple` and `return-object` do not change its selection model. The field owner can deliberately change or reset the value.

Verify an unknown selected key displays raw text and gains its label when loaded without changing the field value; verify idle, loading, failure and empty states inside the control; choosing a key updates the field; asynchronous failure/retry preserves selection; disabled and stale choices cannot be committed; and invalid required values follow field rules. See the [entry contract](../../contracts/entries.md).

## Custom option and selected-value content

On the ordinary entry-control path, provide either slot or both. Slot content
is passive phrasing content, such as text and a decorative icon. Use an
[inline peer layout](UiLayout.md#inline-layouts) to arrange several pieces
inside either slot. Options can show a name and secondary line of text. The picker
supplies the interactive option and trigger, selection cues, and keyboard
handling.

`key` is the string editing value and `label` is the resolved entry text.
`payload` is inferred from `UiEntryControl<P>` and may be undefined. Supply it
on entries in a static array or in provider results. A retained selection
uses its last known label and payload. An unknown key supplies the key as the
label and an undefined payload. The picker supplies placeholders, group
labels and source-status content outside these slots.

```vue
<script setup lang="ts">
import { createUiEntryControl, createUiFieldControl, UiField, UiIcon, UiSelect } from '@uninterface/uninterface'

const accounts = [
  { key: 'alicia', name: 'Alicia Koch', email: 'alicia@example.com' },
  { key: 'max', name: 'Max Leiter', email: 'max@example.com' },
]
const account = createUiFieldControl(accounts[0].key)
const accountEntries = createUiEntryControl(accounts.map(account => ({
  key: account.key,
  label: `${account.email} — ${account.name}`,
  payload: account,
})))
</script>

<template>
  <UiField :field="account" label="Account">
    <UiSelect :control="accountEntries">
      <template #option="{ label, payload }">
        <UiIcon name="email" /> {{ payload?.email ?? label }}
      </template>
      <template #value="{ label, payload }">
        <UiIcon name="email" /> {{ payload?.name ?? label }}
      </template>
    </UiSelect>
  </UiField>
</template>
```

Use an entry label that identifies the choice, includes any identifying text
shown by the option, and works as fallback on both surfaces. The label
supplies the accessible option name and the text for type-ahead where the
picker supports it. A closed picker still exposes the selected label when its
visible display contains only an icon.

Using either slot requires `input.select.single.v2`. Backends can declare
`input.select.single.rich-option.v1` and `input.select.single.rich-value.v1`
independently. For each surface without rich rendering, the picker displays
the same label it would normally display. Inspect the optional declarations
through [getUiRuntime](../functions/getUiRuntime.md) when the application needs
to distinguish these presentations. Declare the rich capability explicitly
only where the application needs that presentation.

## Native and composite presentations

Backends may use a browser-native select or a composite picker. Presentation does not change public value or search capabilities; concrete interaction and customization support belong in backend documentation.

The choice may be presented by a native select or a toolkit combobox/listbox. Both must preserve the supplied value and collapsed label, omit hidden placeholder/retained-value records from candidates, make disabled/status entries unselectable, and remain openable during source loading or failure. Composite presentation does not imply editable search, multiple selection or any other extra public capability. Labels, descriptions and state belong on the actual interaction target, including when the toolkit renders wrappers or teleports the candidate surface. Shared acceptance checks observe these semantics; native option-element assertions apply only to native presentations.

Requires backend `control.focus.v1` for the shared focus handle.

An open composite picker handles Escape by closing its choices and returning
focus to its trigger. A later Escape follows the enclosing overlay's dismissal
policy. Browser-managed native select popups follow platform behavior.
See the [frame contract](../../contracts/frame.md#modal-run-contract).

## Search binding

Supply the [`search` binding](#props) for query-driven candidates. The field continues to own a string key; query text is not the selected value. Candidate acceptance is current/disabled gated. See the [search guide](../../guides/search.md).

When the editor loses focus, it restores the committed label and clears candidates for any abandoned query. Exact label matches remain eligible in search mode. Use the optional `#suggestion` slot in that mode to customize option content with the [`UiSuggestions` slot contract](UiSuggestions.md#api).

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
