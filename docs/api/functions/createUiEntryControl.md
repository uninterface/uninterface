# createUiEntryControl

Creates a business-owned source/selection control.

## API

### Import

```ts
import { createUiEntryControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiEntryControl,
  UiLifetimeParticipation,
  UiEntrySelection,
  UiEntrySource,
} from '@uninterface/uninterface'

export declare function createUiEntryControl<P = unknown>(
  source: UiEntrySource<P>,
  options?: {
    selection?: readonly UiEntrySelection[]
  } & UiLifetimeParticipation<UiEntryControl<NoInfer<P>>>,
): UiEntryControl<P>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `P` | Payload carried by an entry. Defaults to `unknown`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `source` | [`UiEntrySource`](../types/UiEntrySource.md)`<P>` | Static entries or an asynchronous provider that receives the current query and abort signal. |
| `options` | `{ selection?: readonly` [`UiEntrySelection`](../types/UiEntrySelection.md)`[] } &` [`UiLifetimeParticipation`](../types/UiLifetimeParticipation.md)`<`[`UiEntryControl`](../types/UiEntryControl.md)`<NoInfer<P>>>` | Optional selection scopes, lifetime and custom handlers. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiEntryControl`](../types/UiEntryControl.md)`<P>` | An entry collection and selection control. The business owner manages its lifetime. |

## Usage

An optional [lifetime binding](../types/UiLifetimeBinding.md) coordinates
disposal. Supply custom [lifetime policies](../types/UiLifetimeParticipation.md)
only with a binding. Deactivation preserves the session by default. Disposing
the control independently detaches it.

This Vue setup excerpt assumes imports of `createUiEntryControl` and Vue’s `onUnmounted`, plus the application’s choices endpoint.

```ts
const entries = createUiEntryControl(async ({ signal, query }) => {
  const response = await fetch(`/api/choices?q=${encodeURIComponent(query)}`, { signal })
  if (!response.ok) throw new Error('Choices unavailable')
  const records = await response.json()
  return records.map(record => ({ key: record.id, label: record.name }))
})
onUnmounted(() => entries.dispose())
```

An ordinary item can supply a semantic `color` for
[segmented selection](../../guides/segmented-selection.md#segment-colors).
The editor checks the role against the installed theme when it receives the items.

Static entries and provider results can supply a typed `payload` on individual
items. For an example using it in a picker, see [`UiSelect`](../components/UiSelect.md#custom-option-and-selected-value-content).

Static sources are available immediately; asynchronous providers remain idle until load/search/refresh. Views request loading according to their lifecycle; UiSelect supports deferring it until selection intent through autoLoad=false. Clear unloads a collection without replacing its control or losing retained descriptions. Scopes and source identity are fixed at construction. For a different source integration create a new control, or return updated business data on refresh. No presentation backend or provider is required to use the factory.

The control manages requests, revisions, result state and selection. Application code defines data meaning and owns lifetime; backends render. Verify asynchronous failure/retry, selection retention and disposal using the [entry contract](../../contracts/entries.md) and [control reference](../types/UiEntryControl.md).
