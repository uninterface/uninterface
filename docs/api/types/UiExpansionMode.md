# UiExpansionMode

The expansion policy: `'single' | 'multiple'`.

## API

### Import

```ts
import type { UiExpansionMode } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiExpansionMode = 'single' | 'multiple'
```

### Values

| Value | Meaning |
| --- | --- |
| `'single'` | At most one keyed region is expanded. |
| `'multiple'` | More than one keyed region can be expanded. |

## Usage

Single permits zero or one expanded key. Expanding another key replaces the previous one atomically. Multiple retains other expanded keys. Neither mode requires a panel to remain open. These policies do not choose layout, keyboard grouping or toolkit appearance.

Core validates the policy; backends only receive individual expansion states. Verify that single permits closing the last key and that multiple preserves unrelated keys. See [`UiExpansionControl`](UiExpansionControl.md).
