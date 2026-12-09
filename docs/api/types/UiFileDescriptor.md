# UiFileDescriptor

File acquisition and upload: `UiFileDescriptor`

## API

### Import

```ts
import type { UiFileDescriptor } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiFileDescriptor<TValue = unknown, TMetadata = unknown> {
  key: string
  value: TValue
  name: string
  size?: number
  mediaType?: string
  lastModified?: number
  contentUrl?: string
  previewUrl?: string
  metadata?: TMetadata
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `TValue` | Value represented by the file descriptor. Defaults to `unknown`. |
| `TMetadata` | Application metadata carried by the descriptor. Defaults to `unknown`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `key` | `string` | Stable application identifier for the file. |
| `value` | `TValue` | Application value for the file, such as a selected File or a retained service handle. |
| `name` | `string` | File name for display. |
| `size` | `number` | Optional. Size in bytes, when known. |
| `mediaType` | `string` | Optional. MIME type, when known. |
| `lastModified` | `number` | Optional. Last-modified timestamp in milliseconds since the Unix epoch, when known. |
| `contentUrl` | `string` | Optional. URL for the file's content, when available. |
| `previewUrl` | `string` | Optional. URL for a preview, when available. |
| `metadata` | `TMetadata` | Optional application-owned metadata. |

## Ownership and implementation

A descriptor carries the file identity and business value through acquisition and service handoff. See [file acquisition and uploads](../../guides/files.md).

## Observable verification

Verify stable identity and metadata across same-key replacement and retained/service handoff.
