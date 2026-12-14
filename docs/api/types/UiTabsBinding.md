# UiTabsBinding

Producer-independent contract consumed by UiTabs: The stable id is document-unique, with the same value during SSR/hydration. Reactive selectedKey owns display; disabled blocks user requests. requestSelected is a request, not an acceptance signal: the producer may decline or decide asynchronously by retaining selectedKey. Producers own cancellation/stale-decision policy for asynchronous decisions. One stable binding identity associates one bar with its panels. Changing binding identity requires a keyed remount. No factory inspection is required. Verify a denied request leaves both actual native selected styling and panel visibility unchanged.

## API

### Import

```ts
import type { UiTabsBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiTabsBinding {
  readonly target: 'tabs'
  readonly id: string
  readonly selectedKey: string
  readonly disabled: boolean
  readonly requestSelected: (key: string) => void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `'tabs'` | Read-only. Identifies the tabs contract. |
| `id` | `string` | Read-only. Stable, document-unique identity; use an SSR-stable value on a server. |
| `selectedKey` | `string` | Read-only. Key of the currently selected tab. |
| `disabled` | `boolean` | Read-only. Whether selection requests are blocked. |
| `requestSelected` | `(key: string) => void` | Read-only. Request a new selected key from the owner. |

## Usage

Core derives tab and panel IDs from both the binding ID and the tab key. Keys need only be unique within their bar. Treat generated DOM IDs as opaque and use the rendered `aria-controls` and `aria-labelledby` references to find the associated elements.

See [createUiTabsControl](../functions/createUiTabsControl.md) and the [panels guide](../../guides/panels.md).
