# UiEmptyCause

The owner supplies the cause for the relevant result area. See [`UiEmpty`](../components/UiEmpty.md#props) for the localized labels and [empty-state authoring](../../guides/empty-states.md#choose-the-cause) for selection of a cause.

## API

### Import

```ts
import type { UiEmptyCause } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiEmptyCause = 'no-data' | 'no-match' | 'error'
```

### Values

| Value | Meaning |
| --- | --- |
| `'no-data'` | The source has no records to present. |
| `'no-match'` | No records match the current query. |
| `'error'` | The current read failed. |
