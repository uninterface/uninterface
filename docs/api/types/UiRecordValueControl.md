# UiRecordValueControl

`UiRecordValueControl<T extends Record<string, any>>` is the factory-created result of [createUiRecordValueControl](../functions/createUiRecordValueControl.md)

## API

### Import

```ts
import type { UiRecordValueControl } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiFieldControl } from '@uninterface/uninterface'

export interface UiRecordValueControl<T extends Record<string, any>> {
  readonly field: UiFieldControl<T>
  readonly fields: {
    readonly [K in keyof T]: UiFieldControl<T[K], any>
  }
  dispose(): void
}
```

### Type parameters

| Type parameter | Meaning |
| --- | --- |
| `T` | Record assembled from the child field values. Constrained to `Record<string, any>`. |

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `field` | [`UiFieldControl`](UiFieldControl.md)`<T>` | Read-only. Parent field that validates and contributes the complete record. |
| `fields` | `{ readonly [K in keyof T]:` [`UiFieldControl`](UiFieldControl.md)`<T[K], any>; }` | Read-only. Child field controls keyed by record member. |
| `dispose` | `() => void` | Release record coordination and child participation. |

## Usage

- `field:` [`UiFieldControl`](UiFieldControl.md)`<T>` contributes the complete record to a parent.
- `fields: { readonly [K in keyof T]:` [`UiFieldControl`](UiFieldControl.md)`<T[K], any> }` exposes the borrowed scalar editors with their typed business values.
- `dispose(): void` ends the aggregate session and releases child coordination.

The aggregate owns coordination; supplied scalar controls retain their raw drafts and rules. Do not also place those scalar fields in another form while this aggregate is active. Views borrow `fields`; mounting/hiding them does not initialize, accept or dispose anything. Keep one explicit business owner and dispose it once its session ends.

If a synchronous observer throws while the record locks, disposal still releases
all child fields for reuse. Vue may log the error or send it to the application's
`app.config.errorHandler`. If the error escapes Vue, direct disposal propagates
it to the caller after cleanup. During [lifetime disposal](../../contracts/lifetime.md#failures-and-control-policies),
the owner reports errors that escape Vue in the `dispose` phase.

Verify full-record validation/dirty state, staged acceptance/reset, lock propagation without overwriting disabled flags and safe child reuse after disposal. [Usage guide](../../guides/editable-collections.md).
