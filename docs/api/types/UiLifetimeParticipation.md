# UiLifetimeParticipation

Adds optional lifetime ownership and typed lifecycle policies to a control factory.

## API

### Import

```ts
import type { UiLifetimeParticipation } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiLifetimeActivation, UiLifetimeBinding, UiLifetimeDeactivation } from '@uninterface/uninterface'

type Context<C> = { readonly control: C; readonly lifetime: UiLifetimeBinding }

export type UiLifetimeParticipation<
  C,
  A extends string = never,
  D extends string = never,
> =
  | {
      readonly lifetime?: UiLifetimeBinding
      readonly lifetimePolicy?: undefined
    }
  | {
      readonly lifetime: UiLifetimeBinding
      readonly lifetimePolicy?: {
        readonly activate?:
          | A
          | ((event: Context<C> & UiLifetimeActivation) => void)
        readonly deactivate?:
          | D
          | ((event: Context<C> & UiLifetimeDeactivation) => void)
        readonly dispose?: (event: Context<C>) => void
      }
    }
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `C` | Control supplied to each policy handler. |
| `A` | Activation preset names, default `never`. |
| `D` | Deactivation preset names, default `never`. |

### Fields

The optional `lifetimePolicy` property, its handlers and the fields supplied
in their event objects are read-only. A policy requires a lifetime binding.

| Field | Type | Meaning |
| --- | --- | --- |
| `lifetime` | [`UiLifetimeBinding`](UiLifetimeBinding.md) | Read-only. Optional without a policy. Required when a policy is supplied. |
| `lifetimePolicy.activate` | `A \| ((event: Context<C> &` [`UiLifetimeActivation`](UiLifetimeActivation.md)`) => void)` | Read-only. Optional preset or handler receiving control, lifetime, first and signal. |
| `lifetimePolicy.deactivate` | `D \| ((event: Context<C> &` [`UiLifetimeDeactivation`](UiLifetimeDeactivation.md)`) => void)` | Read-only. Optional preset or handler receiving control, lifetime and reason. |
| `lifetimePolicy.dispose` | `(event: Context<C>) => void` | Read-only. Optional extra cleanup before mandatory control cleanup. Receives control and lifetime. |

## Usage

Use the supplied `control` inside callbacks. Activation can run before the factory returns. Custom handlers supplement mandatory disposal. Verify that independently disposing the control triggers the disposal handler once and leaves its owner alive. See [form options](../functions/createUiFormControl.md) and [list policies](UiListOptions.md).

[Lifetime contract](../../contracts/lifetime.md) · [Factory](../functions/createUiLifetimeControl.md) · [`UiLifetimeActivation`](UiLifetimeActivation.md) · [`UiLifetimeDeactivation`](UiLifetimeDeactivation.md)
