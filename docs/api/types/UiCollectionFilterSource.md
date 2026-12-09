# UiCollectionFilterSource

`UiCollectionFilterSource<F>` connects filter sessions to a query owner.

## API

### Import

```ts
import type { UiCollectionFilterSource } from '@uninterface/uninterface'
```

### Declaration

```ts
export interface UiCollectionFilterSource<F> {
  read(): Readonly<F>
  update(transform: (current: Readonly<F>) => F): boolean
  disabled?(): boolean
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `F` | Business filter payload carried by the collection query. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `read` | `() => Readonly<F>` | Read the current committed filters. |
| `update` | `(transform: (current: Readonly<F>) => F) => boolean` | Apply a transformation to the latest filters and report whether it was accepted. |
| `disabled` | `() => boolean` | Optional. Report collection-level interaction restrictions. |

## Usage

read(): Readonly<F> returns reactive current criteria. update(transform: (current: Readonly<F>) => F): boolean must synchronously call transform once against the latest criteria and publish accepted changes before returning true; false means unavailable/rejected. Identity-preserving transforms must not request data. Optional disabled(): boolean tightens filter availability. The source owns any asynchronous data reading and its failure handling.

Do not implement update as an async function or return a remote-request Promise. Use createUiListFilterSource for existing list bindings. The filter controls do not infer a predicate engine or dispose the source. Verify atomic latest-query updates, reactive external replacement and no-op suppression.

See [reusable collection filters](../../guides/collection-filters.md) for ownership, examples and acceptance.
