# useUiCollectionFilter

Reads the nearest collection filter view context. Call during Vue setup.

## API

### Import

```ts
import { useUiCollectionFilter } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiCollectionFilterViewContext } from '@uninterface/uninterface'

export declare function useUiCollectionFilter(): UiCollectionFilterViewContext
```

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiCollectionFilterViewContext`](../types/UiCollectionFilterViewContext.md) | The nearest filter view context with reactive binding and presentation access, submission and clear operations. Throws when no filter host is present. |

The stable returned object has reactive binding/presentation getters plus submit() and clear(). Read getters in render/computed functions; do not destructure snapshots when context can change. Submit and clear emit the host's applied event for committed/unchanged results; live binding changes do not. The helper does not own the editor or query lifetime and does not inspect DOM/backend names.

## Observable verification

Verify nested business components see updated presentation without remount, custom usage fallbacks and accessible labels when the host provides visual identity.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.
