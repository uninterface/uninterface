# UiNavMenuBinding

A producer-independent projection for UiNavMenu. currentKey is confirmed independently of metadata status. currentPath contains resolved submenu ancestry and the destination. request intercepts ordinary clicks synchronously and returns an outcome. retry resolves metadata again. The consumer borrows control and never disposes it.

## API

### Import

```ts
import type { UiNavMenuBinding } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiEntryControl,
  UiNavigationResult,
  UiNavigationStatus,
} from '@uninterface/uninterface'

export interface UiNavMenuBinding {
  readonly control: UiEntryControl
  readonly currentKey: string | undefined
  readonly currentPath: readonly string[]
  readonly status: UiNavigationStatus
  readonly disabled: boolean
  onLoadError: UiEntryControl['onLoadError']
  href(key: string): string | undefined
  request(key: string, event?: MouseEvent): Promise<UiNavigationResult>
  retry(): Promise<void>
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `control` | [`UiEntryControl`](UiEntryControl.md) | Read-only. Entry control that supplies the navigation tree. |
| `currentKey` | `string \| undefined` | Read-only. Confirmed key chosen by the application. |
| `currentPath` | `readonly string[]` | Read-only. Ordered keys identifying the path to the confirmed current location. |
| `status` | [`UiNavigationStatus`](UiNavigationStatus.md) | Read-only. Current resolution state of the menu. |
| `disabled` | `boolean` | Read-only. Whether navigation requests are blocked. |
| `onLoadError` | [`UiEntryControl`](UiEntryControl.md)`['onLoadError']` | Subscribe to failed branch reads and return an unsubscribe function. |
| `href` | `(key: string) => string \| undefined` | Resolve the native link destination for an entry key. |
| `request` | `(key: string, event?: MouseEvent) => Promise<`[`UiNavigationResult`](UiNavigationResult.md)`>` | Request navigation without committing application current state. |
| `retry` | `() => Promise<void>` | Retry navigation metadata or entry loading as applicable. |

## Ownership and verification

Verify requests use the binding and confirmed current state survives view remount. See [navigation ownership and acceptance](../../guides/navigation-menus.md).

## Load failures

Subscribe with `onLoadError(handler)` and keep the returned unsubscribe function. The handler receives the Error and the typed context for each current failed attempt. This is the entry source stream. Breadcrumb metadata uses the navigation owner’s location context. [`UiBranchLoadErrorContext`](UiBranchLoadErrorContext.md)
