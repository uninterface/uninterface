# UiFileCollection

Existing file collection presentation. Use in an application initialized by createUiApplication.

## API

### Import

```ts
import { UiFileCollection } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `files` | `readonly` [`UiFileDescriptor`](../types/UiFileDescriptor.md)`[]` | Required | Existing file descriptors with unique keys. |
| `removable` | `boolean` | `false` | Offers removal for eligible files. |
| `disabled` | `boolean` | `false` | Prevents user removal. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | `{ file:` [`UiFileDescriptor`](../types/UiFileDescriptor.md) `}` | Replaces the preview of one descriptor. Defaults to [`UiFilePreview`](UiFilePreview.md). |

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `remove` | `(file:` [`UiFileDescriptor`](../types/UiFileDescriptor.md)`)` | Reports an eligible removal request before the array update. |
| `update:files` | `(files:` [`UiFileDescriptor`](../types/UiFileDescriptor.md)`[])` | Requests the filtered array. The parent supplies the authoritative list and owns persistence. |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | File collection surface | Ordinary bubbling DOM events can be observed on the file collection surface. Use authored descendants for element-specific behavior. |

### Strategies

None.

## Usage

Use `v-model:files` when the parent will accept the filtered array after a removal request.

```vue
<UiFileCollection v-model:files="attachments" removable />
```

## Ownership and implementation

The application owns collection membership, ordering and remote deletion. A removal request does not delete a server resource. Backends present collection items and named remove controls, preserving descriptor identity.

See the [existing file collection presentation guide](../../guides/files.md) for setup and composition.

## Observable verification

Verify removing one key retains all others, disabled removal is blocked, and duplicate keys fail.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
