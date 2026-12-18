# UiToggleButtonBinding

Connect one owner of a boolean mode to [`UiToggleButton`](../components/UiToggleButton.md). The view reads live state and requests changes.

## API

### Import

```ts
import type { UiToggleButtonBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiToggleButtonBinding {
  readonly target: 'toggleButton'
  readonly value: boolean
  readonly disabled: boolean
  readonly loading: boolean
  readonly activate: (next: boolean) => void | Promise<void>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `target` | `'toggleButton'` | Identifies the compatible component. |
| `value` | `boolean` | Accepted state currently presented. |
| `disabled` | `boolean` | The owner blocks activation. Local restrictions can also block it. |
| `loading` | `boolean` | Activity is visible and activation is blocked. |
| `activate` | `(next: boolean) => void \| Promise<void>` | Request the next value. The owner controls publication, errors, retry and concurrency. |

## Usage

```ts
import { ref } from 'vue'
import type { UiToggleButtonBinding } from '@uninterface/uninterface'

const bold = ref(false)
const binding: UiToggleButtonBinding = {
  target: 'toggleButton',
  get value() { return bold.value },
  disabled: false,
  loading: false,
  activate(next) { bold.value = next },
}
```

Pass `<UiToggleButton :binding="binding">Bold</UiToggleButton>`. Use getters over reactive state for values that change. An asynchronous owner should publish loading before awaiting, handle failure, and clear loading when the current request settles. Returning a promise alone does not change activity or the displayed state.

## Acceptance

Verify that the binding sees one request with the desired next value, that independent owner changes appear immediately on render, and that read-only or unavailable controls issue no requests.
