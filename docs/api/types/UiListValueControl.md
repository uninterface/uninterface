# UiListValueControl

`UiListValueControl<T, E extends UiListValueEditor<T> = UiListValueEditor<T>>` is a factory-created object  It owns an editable collection independently of its presentation.

## API

### Import

```ts
import type { UiListValueControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type {
  UiFieldControl,
  UiListKey,
  UiListValueEditor,
} from '@uninterface/uninterface'

export interface UiListValueControl<
  T,
  E extends UiListValueEditor<T> = UiListValueEditor<T>,
> {
  readonly field: UiFieldControl<readonly T[]>
  readonly state: {
    readonly items: readonly T[]
    readonly revision: number
    readonly pending: boolean
    readonly stale: boolean
    readonly invalidKeys: readonly UiListKey[]
    readonly firstInvalidKey: UiListKey | undefined
    readonly disposed: boolean
  }
  editor(key: UiListKey): E
  itemKey(item: T): UiListKey
  findEditor(key: UiListKey): E | undefined
  insert(
    item: T,
    options?: {
      before?: UiListKey
    },
  ): Promise<boolean>
  remove(key: UiListKey): Promise<boolean>
  replace(
    key: UiListKey,
    item: T,
    options?: {
      discardDraft?: boolean
    },
  ): Promise<boolean>
  move(
    key: UiListKey,
    options?: {
      before?: UiListKey
    },
  ): Promise<boolean>
  revealInvalid(
    reveal: (key: UiListKey) => Promise<void>,
    focus: (editor: E, key: UiListKey) => boolean | Promise<boolean>,
  ): Promise<boolean>
  dispose(): void
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Business record represented by the collection. |
| `E` | Editor or editor binding used by the composition. Constrained to [`UiListValueEditor`](UiListValueEditor.md)`<T>`. Defaults to [`UiListValueEditor`](UiListValueEditor.md)`<T>`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `field` | [`UiFieldControl`](UiFieldControl.md)`<readonly T[]>` | Read-only. [`UiFieldControl`](UiFieldControl.md)`<readonly T[]>`; contributes all children to one parent form |
| `state.items` | `readonly T[]` | Full keyed order with copied last successfully parsed typed values; read-only projection, not an editing API |
| `state.revision` | `number` | Reactive projection/membership revision; owners can refresh a local list source |
| `state.pending` | `boolean` | Some child projection is still parsing |
| `state.stale` | `boolean` | At least one raw draft is not represented by its last successful projection; waiting for a validation boundary is stale without being pending |
| `state.invalidKeys` | `readonly` [`UiListKey`](UiListKey.md)`[]` | Invalid children in full business order, including hidden ones |
| `state.firstInvalidKey` | [`UiListKey`](UiListKey.md) `\| undefined` | Invalid children in full business order, including hidden ones |
| `state.disposed` | `boolean` | Owner has ended |
| `editor` | `(key:` [`UiListKey`](UiListKey.md)`) => E` | The owned typed editor; unknown/disposed keys reject |
| `insert` | `(item: T, options?: { before?:` [`UiListKey`](UiListKey.md)`; }) => Promise<boolean>` | Insert before a known key, otherwise append; duplicate keys reject |
| `remove` | `(key:` [`UiListKey`](UiListKey.md)`) => Promise<boolean>` | Remove and dispose its editor exactly once |
| `replace` | `(key:` [`UiListKey`](UiListKey.md)`, item: T, options?: { discardDraft?: boolean; }) => Promise<boolean>` | Same identity only; dirty replacement requires explicit `discardDraft: true`; retains the accepted baseline |
| `move` | `(key:` [`UiListKey`](UiListKey.md)`, options?: { before?:` [`UiListKey`](UiListKey.md)`; }) => Promise<boolean>` | Reorder membership without replacing editors; omission moves to end |
| `revealInvalid` | `(reveal: (key:` [`UiListKey`](UiListKey.md)`) => Promise<void>, focus: (editor: E, key:` [`UiListKey`](UiListKey.md)`) => boolean \| Promise<boolean>) => Promise<boolean>` | Await business reveal of the first invalid key, then call `focus(editor, key)`; returns `Promise<boolean>` |
| `dispose` | `() => void` | Stop coordination, release claims/locks, invalidate asynchronous results, and dispose owned editors |
| `state` | `{ /** Full order using last successfully parsed values, including hidden items. */ readonly items: readonly T[]; readonly revision: number; readonly pending: boolean; /** At least one raw draft is not represented by its last successful projection. */ readonly stale: boolean; readonly invalidKeys: readonly` [`UiListKey`](UiListKey.md)`[]; readonly firstInvalidKey:` [`UiListKey`](UiListKey.md) `\| undefined; readonly disposed: boolean; }` | Read-only keyed projection and validation observations listed above. |
| `itemKey` | `(item: T) =>` [`UiListKey`](UiListKey.md) | The value owner's identity rule, shared by borrowing projections. |
| `findEditor` | `(key:` [`UiListKey`](UiListKey.md)`) => E \| undefined` | Safe lookup for a view finishing a render after membership changed. |

## Usage

Membership methods return `Promise<boolean>`. A committed change returns `true`, even if an observer immediately makes a later change. A disabled session, a no-op or a prepared change superseded before publication returns `false`. Invalid identities or operations reject. Use these methods instead of mutating state arrays. A whole `field.set()` replacement conflicts with a dirty collection; deliberate `field.accept()` is authoritative baseline adoption. Canonical parent acceptance is normally selected through `form.submit(save, { accept })` or UiForm.accept.

`revealInvalid` takes `(key) => Promise<void>` and `(editor, key) => boolean | Promise<boolean>`. Clear filters/select the page and await rendering in reveal; use a view's public focus handle in focus. Changes to membership/draft, owner disposal or a newer recovery cancel stale focus. Business reveal callbacks must not mutate the validated draft.

Last valid projection values are retained while raw input is invalid. Check `stale`, `pending` and `invalidKeys` before treating totals as current; do not submit this projection. Under `projection: 'validate'`, edits mark the projection stale immediately and retain values until explicit child validation (text blur) or coordinated parent validation. No automatic initial inspection runs in this mode. The parent submits freshly validated full values. Same-key canonical acceptance reuses editors. Changed keys dispose old editors and create clean new ones; use stable local identities when persistence should preserve editor identity.

Disposal clears membership and releases every captured editor and claim even if an observer or disposer throws. Cleanup failures still reach the caller after all releases have been attempted. Implementation responsibilities include staged preparation before publication, exclusive claims and cycle protection, private child validation, independent locks and asynchronous currentness checks. Verify complete hidden-child validation, failures without partial membership/baseline changes, retention across views and cleanup exactly once. See [the guide](../../guides/editable-collections.md).

`itemKey(item): UiListKey` exposes the value owner's stable identity rule to borrowing projections. `findEditor(key): E | undefined` is a safe lookup for stale rendered rows; unknown, removed or disposed targets return undefined. The existing editor(key) remains strict. [Collection editors](../../guides/collection-editors.md) use both without creating a second membership authority.
