# createUiTreeControl

Creates a hierarchy from a [`UiTreeSource`](../types/UiTreeSource.md) of typed business records.  A tree and a flat table can share this control, its loaded branches and its requests.

## API

### Import

```ts
import { createUiTreeControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiTreeControl, UiTreeSource } from '@uninterface/uninterface'

export declare function createUiTreeControl<T>(
  source: UiTreeSource<T>,
): UiTreeControl<T>
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business type of each node's `item`. |

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `source` | [`UiTreeSource`](../types/UiTreeSource.md)`<T>` | Root nodes or a provider for them. Child sources can be static or lazy. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiTreeControl`](../types/UiTreeControl.md)`<T>` | An owned hierarchy control with branch lookup, loading and disposal. |

## Usage

In this excerpt, the application supplies `loadTeams` and forwards the abort signal to its source.

```ts
const departments = createUiTreeControl([
  {
    key: 'operations',
    label: 'Operations',
    item: { code: 'OPS' },
    children: ({ signal }) => loadTeams('operations', signal),
  },
])
```

Use [`UiTreeControl`](../types/UiTreeControl.md) to load or refresh direct children without mounting a view. The business owns disposal. Provider data is validated before publication. Duplicate keys and cycles are invalid. Data updates replace a provider's result on refresh. Treat published snapshots as immutable. Selection and visual expansion belong to consuming views or application state.
