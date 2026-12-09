# UiUploadIssue

Localized workflow feedback: a literal string or a message descriptor. Raw transport exceptions are never displayed by default.

## API

### Import

```ts
import type { UiUploadIssue } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiMessageDescriptor } from '@uninterface/uninterface/i18n'

export type UiUploadIssue = string | UiMessageDescriptor
```

### Semantics

See [`UiMessageDescriptor`](UiMessageDescriptor.md) for the fields of the object variant.

### Variants

Supply either literal public feedback or a message descriptor for localized feedback. See [`UiMessageDescriptor`](UiMessageDescriptor.md) for the object fields.

## Ownership and implementation

See the [upload workflow guide](../../guides/files.md) and [upload-region contract](../../contracts/upload-region.md).

## Observable verification

Verify a rejection presents actionable application-safe text without exposing transport diagnostics, and recovery clears the issue at the documented transition. See the [shared workflow acceptance cases](../../contracts/upload-region.md#acceptance).
