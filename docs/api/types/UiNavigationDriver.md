# UiNavigationDriver

The application owns current. navigate reports an outcome and commits state only when accepted. href is optional and must describe the same destination as navigate. Honor signal before committing asynchronous work where possible; cancellation cannot promise rollback of an external router.

## API

### Import

```ts
import type { UiNavigationDriver } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiNavigationResult } from '@uninterface/uninterface'
import type { MaybeRefOrGetter } from 'vue'

export interface UiNavigationDriver {
  readonly current: MaybeRefOrGetter<string | undefined>
  href?(key: string): string | undefined
  navigate(
    key: string,
    context: {
      signal: AbortSignal
    },
  ): UiNavigationResult | Promise<UiNavigationResult>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `current` | `MaybeRefOrGetter<string \| undefined>` | Read-only. Reactive confirmed location key owned by the application. |
| `href` | `((key: string) => string \| undefined) \| undefined` | Optional. Return a native destination matching the target of `navigate`. |
| `navigate` | `(key: string, context: { signal: AbortSignal; }) =>` [`UiNavigationResult`](UiNavigationResult.md) `\| Promise<`[`UiNavigationResult`](UiNavigationResult.md)`>` | Attempt navigation and report its outcome. Observe the request abort signal before committing asynchronous work. |

## Ownership and verification

Check confirmed location, refused navigation and cancelled requests. See [navigation ownership and acceptance](../../guides/navigation-menus.md).