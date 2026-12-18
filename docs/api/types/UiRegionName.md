# UiRegionName

`'start' | 'main' | 'end'`  Identifies a stable UiRegionLayout allocation, independently of slot presence or array position. Main is a local role, not an HTML landmark.

## API

### Import

```ts
import type { UiRegionName } from '@uninterface/uninterface'
```

### Declaration

```ts
declare const regionNames: readonly ['start', 'main', 'end']

export type UiRegionName = (typeof regionNames)[number]
```

## Usage

Used by [`UiRegionResizeBoundary`](UiRegionResizeBoundary.md). Core validates names; backends render named allocations while preserving content identity. Verify that removing start does not turn main into a different logical region. See [`UiRegionLayout`](../components/UiRegionLayout.md).
