# UiLifetimeOptions

Configures a business activity when creating its owner.

## API

### Import

```ts
import type { UiLifetimeOptions } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLifetimeBinding, UiLifetimeParticipant } from '@uninterface/uninterface'

export interface UiLifetimeOptions {
  readonly active?: boolean
  readonly parent?: UiLifetimeBinding
  readonly onError?: (
    error: Error,
    context: { readonly phase: keyof UiLifetimeParticipant },
  ) => void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `active` | `boolean` | Read-only. Optional initial request, default true. |
| `parent` | [`UiLifetimeBinding`](UiLifetimeBinding.md) | Read-only. Optional parent binding. A disposed parent is invalid. |
| `onError` | `(error: Error, context: { readonly phase: keyof` [`UiLifetimeParticipant`](UiLifetimeParticipant.md) `}) => void` | Read-only. Optional reporter for errors thrown or returned as rejected promises by participants. |

## Usage

Create an inactive owner to defer initial work until all dependencies exist. Core reports errors through the supplied callback or the host error reporter. Verify that a failed participant cannot block cleanup.

[Lifetime contract](../../contracts/lifetime.md) · [Factory](../functions/createUiLifetimeControl.md) · [`UiLifetimeParticipant`](UiLifetimeParticipant.md)
