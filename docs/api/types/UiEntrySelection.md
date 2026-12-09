# UiEntrySelection

Selection rules supplied separately from entries to `createUiEntryControl`.

## API

### Import

```ts
import type { UiEntrySelection } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiEntrySelection {
  readonly key: string
  readonly mode: 'single' | 'multiple'
  readonly keys?: readonly string[]
  readonly selectedKeys?: readonly string[]
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Read-only. Stable identifier of the selection scope. |
| `mode` | `'single' \| 'multiple'` | Read-only. Whether that scope can retain one key or multiple keys. |
| `keys` | `readonly string[]` | Read-only. Omit for all ordinary items. Scopes must not overlap. |
| `selectedKeys` | `readonly string[]` | Optional. Read-only. Initial selection supplied for that scope. |

## Usage

```ts
{ key: 'columns', mode: 'multiple', keys: ['name', 'email'], selectedKeys: ['name'] }
```

`key: string` names the scope. `mode` is `single` or `multiple`. Optional `keys: readonly string[]` limits membership; omitting it covers all ordinary items and cannot coexist with another scope. Optional `selectedKeys` supplies initial state. Single scopes accept at most one key. Scopes cannot overlap; their configuration is fixed for the control lifetime.

State is read through `selectedKeys(scope)` and changed through `choose(key)` or `setSelectedKeys(scope, keys)`. Menu presentation derives check/radio indicators; no special entry kind is required. Parent–descendant selection propagation is not implied. Verify independent scopes, empty selection, toggling and selection retention across source changes. See the [entry contract](../../contracts/entries.md).
