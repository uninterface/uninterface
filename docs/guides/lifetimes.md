# Retain an editing session across views

When switching customers should preserve unfinished work, keep a session
per open customer. Give each session a lifetime. Let temporary views borrow
the session and let the business owner decide when to close it. For a single
form that only lives as long as its component, ordinary
[owner cleanup](business-components.md#reliable-owner-cleanup) still works.

## Own an editing session

This example keeps the draft while the orders list refreshes. Activate
after construction so the business component can assemble its controls
before a handler runs.

```ts
import {
  createUiFieldControl,
  createUiFormControl,
  createUiLifetimeControl,
  createUiListControl,
} from '@uninterface/uninterface'

export function openCustomer(
  initialName: string,
  readOrders: (signal: AbortSignal) => Promise<string[]>,
) {
  const owner = createUiLifetimeControl({ active: false })
  const lifetime = owner.bindings.lifetime
  const form = createUiFormControl(
    { name: createUiFieldControl(initialName) },
    { lifetime },
  )
  const orders = createUiListControl<string>({
    lifetime,
    lifetimePolicy: { activate: 'refresh', deactivate: 'cancel-reads' },
    itemKey: id => id,
    query: { filters: {}, sort: [] },
    async source(_, { signal }) {
      return { items: await readOrders(signal), complete: true }
    },
  })
  return { owner, form, orders }
}
```

Call `session.owner.activate()` when the customer becomes current.
**Active does not mean ready.** The transition is synchronous. The source
can still be pending when the call returns. Display the draft immediately
and use `session.orders.state.activity`, `result` and `error` for the list.
An empty successful result is different from a missing result. Decide which
data the task requires before enabling dependent commands.

Call `session.owner.deactivate()` on a confirmed switch. The example
cancels pending reads. Omit `deactivate` to let them finish in the background.
Call `session.owner.dispose()` only after accepting closure. A refused close
needs no transition. Never use the old owner for a reopened record.

## Choose a view lifetime

| What should survive? | Vue composition |
| --- | --- |
| Draft, validation and list state | Keep the session in the surviving owner. Remount the borrowing editor with `v-if`. Its local state starts fresh. |
| Complete editor instance | Give each opening its own `KeepAlive` boundary with a conditional editor inside. Remove that boundary on close. |
| All visited panels on the page | Use [`UiTabPanel`](../api/components/UiTabPanel.md). Hidden panels stay mounted. Timers and background work need an explicit policy. |

For example, inside a component owning the opening, let the editor borrow
the form. Removing the outer keyed component releases this opening's cache.

```vue
<KeepAlive>
  <CustomerEditor v-if="session.owner.state.active" :form="session.form" />
</KeepAlive>
```

Forward the binding explicitly. A child dialog with a different end point
can have its own owner created with `{ parent: session.owner.bindings.lifetime }`.
Closing the dialog leaves the editor alive. Deactivating the editor suspends
the dialog until both request activity again.

## Give a search dialog a shorter lifetime

An invoice can own a reusable [modal](modals.md) while a product search
belongs to one opening. In this example the dialog component calls
`createProductPicker` once, binds `modal` to its declared `UiModal` and
uses `search.value?.bindings.select` for the picker inside it.

```ts
import { shallowRef } from 'vue'
import {
  createUiLifetimeControl,
  createUiModalControl,
  createUiSearchControl,
  type UiLifetimeBinding,
  type UiLifetimeControl,
  type UiSearchControl,
} from '@uninterface/uninterface'

type Product = { id: string; name: string }

export function createProductPicker(
  invoice: UiLifetimeBinding,
  find: (request: { query: string; signal: AbortSignal }) => Promise<Product[]>,
) {
  const modal = createUiModalControl<Product>({ lifetime: invoice })
  const search = shallowRef<UiSearchControl<Product>>()

  function choose() {
    let opening: UiLifetimeControl | undefined
    return modal.run({
      setup() {
        opening = createUiLifetimeControl({ parent: invoice })
        search.value = createUiSearchControl(find, {
          lifetime: opening.bindings.lifetime,
          key: product => product.id,
          label: product => product.name,
        })
      },
      teardown() {
        opening?.dispose()
        search.value = undefined
      },
    })
  }
  return { modal, search, choose }
}
```

Call `choose()` after mounting the modal. Complete its run with the chosen
product. Apply a completed result only if the invoice still expects it.
A refused close keeps the child alive. Accepted closure retires the search
and leaves the invoice draft alone. Ending the invoice also ends the child,
even if asynchronous presentation cleanup is still running.

## Coordinate dependent work

Use one participant when a task depends on another. Leave automatic list
refresh off if this handler owns the read. Handle view-local subscriptions
at the borrowing view's own boundary.

```ts
import type { UiLifetimeBinding } from '@uninterface/uninterface'

export function followAccount(
  lifetime: UiLifetimeBinding,
  readAccount: (signal: AbortSignal) => Promise<string>,
  showOrders: (id: string, signal: AbortSignal) => Promise<void>,
) {
  return lifetime.attach({
    async activate({ signal }) {
      const id = await readAccount(signal)
      if (!signal.aborted) await showOrders(id, signal)
    },
  })
}
```

Guard publication inside `showOrders` too. Suppress expected cancellation in
the operation if its API rejects on abort. A returned rejection is reported
to the lifetime owner. Use the returned detach function to remove the
participant early. Pass `{ deactivate: true }` to end its current activity.
A handler can run inside `attach()`, before the detach function is returned.

For server rendering, create the owner per request and dispose it in
`finally`. Wait for required data through explicit business operations.
See the [lifetime contract](../contracts/lifetime.md) for callback order,
cancellation, error handling and the difference between activation and readiness.
