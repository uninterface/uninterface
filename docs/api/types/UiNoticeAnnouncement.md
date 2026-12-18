# UiNoticeAnnouncement

Controls how a notice is announced to assistive technology.

## API

### Import

```ts
import type { UiNoticeAnnouncement } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiNoticeAnnouncement = 'off' | 'polite' | 'assertive'
```

### Values

Default off leaves static notices outside live roles; polite uses status and assertive uses alert. Update a mounted notice for announcement, and avoid announcing the same outcome in multiple live regions.

| Value | Meaning |
| --- | --- |
| `'off'` | Suppress live announcement. |
| `'polite'` | Announce without interrupting ongoing assistive output. |
| `'assertive'` | Request immediate live announcement. |

## Usage

Core validates this value; backends render the resolved semantics. Verify dynamic changes and the independent kind/urgency combinations using [`UiNotice`](../components/UiNotice.md).
