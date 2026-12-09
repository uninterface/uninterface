# UiResponsiveProfile

Interface

## API

### Import

```ts
import type { UiResponsiveProfile } from '@uninterface/uninterface'
```

The same export is available from this entry point.

```ts
import type { UiResponsiveProfile } from '@uninterface/uninterface/responsive'
```

### Declaration

```ts
export interface UiResponsiveProfile<Token extends string = string> {
  readonly tokens: readonly Token[]
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `Token` | Token vocabulary supplied by the responsive profile. Constrained to `string`. Defaults to `string`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `tokens` | `readonly Token[]` | Read-only. Supported responsive tokens in the order used by the profile. |

## Usage

A shared responsive vocabulary, independent of its current value and detection algorithm. Create it with [defineUiResponsiveProfile](../functions/defineUiResponsiveProfile.md), which validates its members and freezes a copy. The default generic parameter is `string`; inferred literal types give consumers an exact union.

Use the same profile object in [createUiResponsive](../functions/createUiResponsive.md) and [useUiResponsive](../functions/useUiResponsive.md). Profile identity establishes the expected vocabulary; environment values remain scoped to the Vue application. Definitions can be shared across applications without sharing their reactive sources.

The profile carries no backend properties, thresholds, event listeners, or business data. Declare token meanings in the application/library documentation. Core checks vocabulary and source values, but cannot verify that an external detector correctly implements those meanings. Tests cover immutable definitions, typed inference, valid and invalid source values, and profile matching.
