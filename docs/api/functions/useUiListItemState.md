# useUiListItemState

Read the nearest [`UiList`](../components/UiList.md) item's live context.
Call during setup in a component
rendered inside the list's item slot.

## API

### Import

```ts
import { useUiListItemState } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiListItemContext } from '@uninterface/uninterface'

export declare function useUiListItemState():
  | UiListItemContext<unknown>
  | undefined
```

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiListItemContext`](../types/UiListItemContext.md)`<unknown> \| undefined` | The nearest active list-item context, or `undefined` when outside an item scope. |

## Usage

In component setup, import Vue’s `computed` and `useUiListItemState` to observe current-item state.

```ts
const row = useUiListItemState()
const isCurrent = computed(() => row?.current === true)
```

The returned context is the same object as the item slot's `context`.
It stays stable while the row is mounted. If the binding replaces its
context for the same key, subsequent reads and requests use the replacement.
Read `row.key`, `row.current`, and other properties directly in a reactive
read. Outside an item scope, the query returns `undefined`.
An inner list supplies its own row context and its non-item slots are
outside any enclosing row context.

The list control owns the current key. The query exposes it through
the item's `current` observation and leaves checkbox selection independent.

## Observable verification

Verify that changing the current key updates both slot and descendant
readers, and that nested lists resolve their own context.
