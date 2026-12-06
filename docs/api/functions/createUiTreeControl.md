# createUiTreeControl

Creates a hierarchy from a [UiTreeSource](../types/UiTreeSource.md) of typed business records. Import from `@uninterface/uninterface`. A tree and a flat table can share this control, its loaded branches and its requests.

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

Use [UiTreeControl](../types/UiTreeControl.md) to load or refresh direct children without mounting a view. The business owns disposal. Provider data is validated before publication. Duplicate keys and cycles are invalid. Data updates replace a provider's result on refresh. Treat published snapshots as immutable. Selection and visual expansion belong to consuming views or application state.
