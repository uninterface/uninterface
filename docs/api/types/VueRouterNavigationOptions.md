# VueRouterNavigationOptions

Mapping callbacks belong to the application. Without them, string route names are keys and `{ name: key }` is the target. Use both callbacks for parameterized destinations so confirmed keys and generated hrefs agree. They do not alter breadcrumb hierarchy or establish a second routing owner.

## API

### Import

```ts
import type { VueRouterNavigationOptions } from '@uninterface/uninterface/vue-router'
```

### Declaration

```ts
import type {
  RouteLocationNormalizedLoaded,
  RouteLocationRaw,
} from 'vue-router'

export interface VueRouterNavigationOptions {
  current?(route: RouteLocationNormalizedLoaded): string | undefined
  target?(key: string): RouteLocationRaw
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `current` | `((route: RouteLocationNormalizedLoaded) => string \| undefined) \| undefined` | Optional. Map a confirmed route into a semantic location key. |
| `target` | `(key: string) => RouteLocationRaw` | Optional. Map a destination key into a Vue Router location. |

## Usage

Verify direct routes and redirects map to the actual confirmed destination. See [createVueRouterNavigationDriver](../functions/createVueRouterNavigationDriver.md).
