# UiTree

Browse a hierarchy and select one or more entries inline. Create the source with [createUiTreeControl](../functions/createUiTreeControl.md). The tree supports supplied and lazy branches with either selection mode.

```vue
<UiTree :control="departments" label="Departments">
  <template #end="{ item }">
    <span
      v-if="item.members !== undefined"
      role="note"
      :aria-label="t('memberCount', { count: item.members })"
    >{{ item.members }}</span>
  </template>
</UiTree>

<UiField :field="department" label="Department">
  <UiTree :control="departments" selection="single" />
</UiField>

<UiTree
  v-model="locationKeys"
  :control="locations"
  selection="multiple"
  label="Locations"
/>
```

| Prop | Meaning |
|---|---|
| `control` | Shared hierarchy with keyed nodes and direct-child collections. |
| `label` | Standalone tree name. Standard ARIA naming attributes are also supported. Inside a field, use the field's label. |
| `selection` | `single` by default for one key, or `multiple` for cascading checkboxes. A standalone tree holds its own selection unless the application supplies `v-model`. Inside `UiField`, selection belongs to the field draft. |
| `expandedKeys` | Optional controlled expansion using `v-model:expanded-keys`. Each uncontrolled view maintains its own expansion. Expanding a branch requests its children through the control. |
| `readonly` | Allows browsing and loading while preventing selection edits. |
| `disabled` | Disables selection and disclosure and removes the tree from the Tab sequence. Field restrictions and pending form operations also apply. |

When switching `selection`, supply the matching model value in the same update when the current value has a different type. A mode switch clears pending branch checks.

## Events

| Event | Handler arguments | When it fires |
|---|---|---|
| `load-error` | `(error: Error, key?: string)` | Once per failed load or refresh on the attached control, including application-triggered refreshes. `key` identifies the branch, or is `undefined` for a root load. |
| `update:expandedKeys` | `(keys: readonly string[])` | When the tree requests an expansion change. Use `v-model:expanded-keys` to accept the requested keys. |

`load-error` passes through an `Error` thrown by the source, including its subclass. Other thrown values are wrapped in an `Error` with the original value as `cause`. Events report attempts that fail while the control is attached. Cancelled and superseded attempts are ignored. If several trees share a control, handle feedback in one owning view to avoid duplicate notifications.

### Application-owned error feedback

```vue
<UiTree
  :control="directory"
  @load-error="onLoadError"
/>
```

Handle `load-error` to present a failure in the application's chosen surface, such as a [notification](../functions/createUiNotificationTarget.md). A Retry action calls `directory.refresh(key)` using the event key. The application owns error presentation, dismissal, replacement, and whether to retry when a branch reopens.

## Selection and presentation

A single selection uses `string | null`. Activate the selected row again to clear it. Multiple selection uses an array of unique leaf keys. A leaf has no `children` source. Checking a branch adds its eligible descendant leaves in tree order. Checking the same leaves individually produces the same value. Branch checkbox states are derived from their descendants. An unavailable, unchecked descendant keeps its ancestors mixed when the rest of the subtree is checked.

Checking a branch records a pending check for any unloaded branches below it. The first successful load applies that check to newly available leaves and carries it forward to any newly discovered unloaded branches. While disabled or readonly, the tree remembers those leaves and defers the value update until editing is enabled. Subsequent refreshes leave newly added leaves unchecked. A pending check can be cleared before loading. It lives in the mounted tree for the current selection mode, and an external selection replacement or field reset clears it. Checking a branch alone does not request children.

Use a field codec to map these keys to business values. Collapse, reload and relabelling preserve selection. A key that is absent from the loaded hierarchy stays in the value. The tree shows its selection again when the row returns. If a refresh reorders the selected leaves, the bound array keeps its original order. Use [sameUiSelectionKeys](../functions/sameUiSelectionKeys.md) to make the same membership comparison in application code. The application or field owner can clear or replace an absent key through the bound value. A known ineligible key stays locked until reenabled or replaced by the application or field reset.

To clear a single selection programmatically, set the bound value to `null`. A field can restore its saved value through the form reset.

Disabling a tree preserves its current selection and expansion. It pauses new loads initiated by the view while allowing requests already in flight to finish. Use `readonly` to allow browsing and disclosure while locking selection.

The tree responds to [uiControlSize](../../strategies/uiControlSize.md) as a `selection-editor`. The backend maps the agreed request to its supported row and control sizes. Changing size preserves the selection and expansion.

The default slot replaces the main label area. `#icon` supplies decorative node artwork. `#end` supplies passive end content on branches and leaves. Each receives [UiTreeSlotProps](../types/UiTreeSlotProps.md). Keep the visible node name consistent with the data label. The backend owns the disclosure artwork, selection indicators, focus, layout and source feedback. All slots work independently.

The label area gives space to the row controls and `#end` before truncating its text with an ellipsis. Supply inline content in the default slot for the standard single-line label treatment. The full data label remains available for accessible naming and type-ahead. An authored `aria-describedby` applies to the tree and its rows, alongside field help and validation feedback when present.

Use `#end` for compact, single-line metadata such as a plain count or short status. Uninterface sets no width limit for the slot. Keep the content short in every supported locale since it shares the row with the label. Use a named note if a visible number needs more context for assistive technology. The content aligns to the logical end of the row's label area. When the backend uses a trailing disclosure control, rows in the tree reserve that space even when a row has no disclosure. A tree without trailing controls uses the full label area.

Arrow keys move through visible nodes and disclose or collapse branches. Home, End and type-ahead move focus. Enter or Space toggles selection on an eligible node or expands or collapses a nonselectable branch. In multiple selection, activating a mixed checkbox checks the remaining eligible descendants. If every eligible descendant is already checked, activation clears them. The disclosure control works independently of selection. Tab enters and leaves the tree as one composite. A component ref exposes the shared `focus()` method. The view borrows the source and does not dispose it on unmount. Requires `tree.inline.v1`, `loading.indicator.v1`, `empty.v1` and `control.focus.v1`.

In single selection, clicking the label of an unloaded lazy branch or pressing Enter or Space opens it and requests its children. The current selection stays in place while it loads. After a successful load, activating the row selects or clears it if the row is selectable. A loaded branch with children can use `selectable: true`, and a successful empty result is selectable by default. Use the disclosure control or the arrow keys to open and close a selectable branch independently.

An open branch shows the backend's loading indicator next to its label while children load. Its status is associated with the affected row. A root request shows a labeled indicator in one tree-owned status node outside the tree role. Closing a pending branch keeps the request running and caches its result without reopening the branch.

A successfully loaded empty root shows the localized [UiEmpty](UiEmpty.md) default, “No items.” in English. The public `#empty` slot takes no arguments and replaces the entire root-empty presentation. It is hidden during loading, refreshing and failure. Successful emptiness is passive. The tree adds no live region, status role or focus target to the empty content. Authored actions in the slot manage their own disabled state. Collections retain their elected status announcements independently of their visible empty slots.

```vue
<UiTree :control="departments" label="Departments">
  <template #empty>
    <UiEmpty>No departments yet.</UiEmpty>
  </template>
</UiTree>
```

An empty branch displays as a leaf and does not invoke `#empty`. Use the control's `refresh(key)` to reload the branch if its children may have changed.
