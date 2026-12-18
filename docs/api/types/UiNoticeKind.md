# UiNoticeKind

Selects the semantic meaning of a notice.

## API

### Import

```ts
import type { UiNoticeKind } from '@uninterface/uninterface'
```

### Declaration

```ts
export type UiNoticeKind = 'info' | 'success' | 'warning' | 'error' | 'custom'
```

### Values

Error is a failed outcome, while danger is a theme color. This value does not choose announcement urgency.

| Value | Meaning |
| --- | --- |
| `'info'` | Informational feedback. |
| `'success'` | Confirms a successful outcome. |
| `'warning'` | Calls attention to a condition. |
| `'error'` | Reports a failure. |
| `'custom'` | Uses application-supplied feedback meaning. |

## Usage

Core validates this value; backends render the resolved semantics. Verify dynamic changes and the independent kind/urgency combinations using [`UiNotice`](../components/UiNotice.md).

Standard kinds determine the semantic color and default icon. Custom accepts an optional UiThemeColor and stays neutral when color is omitted; it has no automatic icon. A supplied icon slot always replaces the default, for every kind, including an intentionally empty slot. Color is rejected on standard kinds. Announcement urgency remains independent.
