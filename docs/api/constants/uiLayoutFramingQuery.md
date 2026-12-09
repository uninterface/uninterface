# uiLayoutFramingQuery

Typed `UiStrategyQuery<UiLayoutFraming>`  Queries presentation of allocated layout parts. UiRegionLayout consumes it with the `region-layout` target; backends receive the agreed result.

## API

### Import

```ts
import { uiLayoutFramingQuery } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLayoutFraming, UiStrategyQuery } from '@uninterface/uninterface'

export declare const uiLayoutFramingQuery: UiStrategyQuery<
  UiLayoutFraming,
  void
>
```

### Identity

Applications normally use [uiLayoutFraming](../strategies/uiLayoutFraming.md). Custom strategies can answer this query; ordinary scope and query blocking apply. Supported answers agree only when their complete normalized profiles match. Conflicts restore the default presentation, with no priority or partial merging. See [layout framing](../../guides/layout-framing.md) for responsibility and verification.
