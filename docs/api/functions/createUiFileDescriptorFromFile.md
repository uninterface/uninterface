# createUiFileDescriptorFromFile

Describes a locally acquired browser file.

## API

### Import

```ts
import { createUiFileDescriptorFromFile } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiFileDescriptor } from '@uninterface/uninterface'

export declare function createUiFileDescriptorFromFile(
  file: File,
  options?: {
    key?: string
  },
): UiFileDescriptor<File>
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `file` | `File` | Browser File whose name, size, media type and modification time are copied. |
| `options` | `{ key?: string; }` | Optional identity override. Omit `key` to let Core assign one. |

### Returns

| Return value | Meaning |
| --- | --- |
| [`UiFileDescriptor`](../types/UiFileDescriptor.md)`<File>` | A local descriptor whose `value` is the supplied File. |

## Usage

Call with a file already acquired by the application. For a stable application-owned identity,
supply `options.key`. The descriptor references the original file and can be passed to a
transport or displayed through the [file and preview APIs](../../guides/files.md).

## Observable verification

Verify the descriptor retains the original File, copies its metadata and honors an explicit key.
