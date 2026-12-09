# UiFeedbackMessage

Semantic content for one delivery. All members are optional: `kind: UiNoticeKind`, `color: UiThemeColor` (custom kind only), `variant: UiNoticeVariant`, `title: UiTextSource`, `message: UiTextSource`, `details: readonly UiTextSource[]`, `announcement: UiNoticeAnnouncement`, `dismissible: boolean`, `actions: readonly UiFeedbackAction[]`. Defaults match UiNotice: info, off, not dismissible, backend default variant. Text is never HTML. Explicit destination props override corresponding values; default/actions slots replace the corresponding generated content. Backends own text/list markup and action presentation. Verify localized content, kind/urgency independence, slot overrides and actionable recovery.

## API

### Import

```ts
import type { UiFeedbackMessage } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFeedbackAction,
  UiNoticeAnnouncement,
  UiNoticeKind,
  UiNoticeVariant,
  UiTextSource,
  UiThemeColor,
} from '@uninterface/uninterface'

export interface UiFeedbackMessage {
  kind?: UiNoticeKind
  color?: UiThemeColor
  variant?: UiNoticeVariant
  title?: UiTextSource
  message?: UiTextSource
  details?: readonly UiTextSource[]
  announcement?: UiNoticeAnnouncement
  dismissible?: boolean
  actions?: readonly UiFeedbackAction[]
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `kind` | [`UiNoticeKind`](UiNoticeKind.md) | Optional. Semantic category of feedback. |
| `color` | [`UiThemeColor`](UiThemeColor.md) | Optional semantic color override. |
| `variant` | [`UiNoticeVariant`](UiNoticeVariant.md) | Optional. Visual treatment for the notice. |
| `title` | [`UiTextSource`](UiTextSource.md) | Optional. Short localizable heading. |
| `message` | [`UiTextSource`](UiTextSource.md) | Optional. Primary localizable feedback text. |
| `details` | `readonly` [`UiTextSource`](UiTextSource.md)`[]` | Optional. Additional localizable details rendered with the message. |
| `announcement` | [`UiNoticeAnnouncement`](UiNoticeAnnouncement.md) | Optional. Select how assistive technologies announce the notice. |
| `dismissible` | `boolean` | Optional. Whether the view offers a dismiss action. |
| `actions` | `readonly` [`UiFeedbackAction`](UiFeedbackAction.md)`[]` | Optional. Ordered button descriptors for follow-up or recovery. |

## Usage

See [feedback routing](../../guides/feedback-routing.md) for ownership, complete examples and observable acceptance.

Text sources can update the visible message content without replacing its delivery. See [feedback text and actions](../../guides/feedback-routing.md#content-translations-and-actions).