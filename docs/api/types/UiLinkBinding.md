# UiLinkBinding

Navigation destinations and bindings: `UiLinkBinding`

## API

### Import

```ts
import type { UiLinkBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiLinkBinding {
  readonly href: string | undefined
  readonly current: boolean
  readonly disabled: boolean
  request(event: MouseEvent): void
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `href` | `string \| undefined` | Read-only. Native destination for ordinary and modified navigation. |
| `current` | `boolean` | Read-only. Whether the link refers to the confirmed current location. |
| `disabled` | `boolean` | Read-only. Whether UI activation is blocked. |
| `request` | `(event: MouseEvent) => void` | Called only for ordinary same-window activation; the owner synchronously prevents default if routing. |

## Usage

A projection of application navigation, not a competing router.

## Ownership and implementation

See the [link binding contract](../../contracts/control-binding.md#link-bindings)
for current-location ownership and which activations use native navigation.

## Observable verification

Check that an ordinary click reaches the request handler and a modified click
keeps native navigation behavior.
