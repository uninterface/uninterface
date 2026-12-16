# Activity lifetime

A business owner can coordinate the lifetime of several controls, subscriptions
and subordinate activities through [createUiLifetimeControl](../api/functions/createUiLifetimeControl.md).
The Core capability `control.lifetime.v1` covers the owner, hierarchy,
participation and the control integrations below. It requires no particular view.

## Activity and readiness

**Activation commits immediately. It says nothing about data readiness.**
After `owner.activate()` returns, a customer list may still be loading,
a form may have a draft and a permission check may have failed. The owner
settles any *prerequisites* for entering the activity before activation.
The business composition decides what must finish before an operation is
available. It may track its own readiness or inspect individual controls.

For example, the [list in this editing session](../guides/lifetimes.md#own-an-editing-session)
starts its first asynchronous read during activation. Its lifetime is active
while `orders.state.activity` is `'loading'`. A read failure leaves it active.
With the default deactivation policy a read can also succeed while inactive.

## Ownership and state

- Create an owner per activity. The application manages record keys and
  identifies each opening. Reopening creates a fresh owner. A view borrows
  `owner.bindings.lifetime` and cannot issue transitions through it.
- Activity defaults to requested. An inactive ancestor suppresses effective
  activity without erasing the request. A child can change its request while
  suppressed. Only a change in effective activity starts or ends a period.
  The owner can inspect `state.requestedActive`. Consumers see effective
  `active` and `disposed`. All observations are reactive and read-only.
- Confirmed transitions are synchronous. Resolve refusal, save and navigation
  policy externally. Repeat requests and repeated disposal are inert.
  Activating, deactivating, attaching or creating a child after disposal throws.
  An empty lifetime remains usable until disposed.
- A child can end independently. Ending an ancestor ends every living
  descendant. Disposed lifetimes are inactive and cannot be reused.
- State-changing reentry from synchronous observers, abort listeners or
  participant notifications in the same tree throws. Other trees remain
  independent. An asynchronous continuation must recheck current intent.

## Transition order

1. Commit state across the affected tree before cancellation and callbacks,
   including for synchronous Vue observers. Capture the registrations for
   this transition. During final deactivation the binding already reports
   `disposed: true`.
2. On exit, abort affected activation signals. On final disposal also abort
   lifetime signals. A signal asks cooperative work to stop. Discard obsolete
   results even if the source ignores abort. A dispatched write cannot be undone.
3. On activation invoke parent participants in registration order before
   visiting children in creation order. On exit use the reverse traversal,
   with later siblings and descendants first, then their parent. On disposal,
   finish **all** active deactivations before any disposal callback. Dispose
   inactive participants too, without repeating deactivation.
4. Release ended registrations and disconnect disposed children. Ordering
   governs invocation only. Returned promises never delay a transition.

| Cause | Deactivation reason | State during callback |
| --- | --- | --- |
| Direct deactivation | `deactivate` | Inactive |
| Inherited inactivity at any depth | `parent` | Inactive |
| Disposal, including by an ancestor | `dispose` | Disposed |
| Requested activity cleanup during detachment | `detach` | Owner state unchanged |

Automatic deactivation before disposal is expected and silent. The
[participant](../api/types/UiLifetimeParticipant.md) may omit unused arguments.

## Registration and cancellation

`attach()` synchronizes immediately with an active lifetime, including
during another activation callback. A new participant starts once, outside
the original snapshot. During ordinary deactivation a new registration
waits. Registering the same object twice on one lifetime throws. Separate
lifetimes can share it. Each reattachment starts with `first: true`.

When you create a bound form inside Vue's `watchEffect`, registration itself
does not subscribe the effect to lifetime changes. Reads inside an immediate
activation handler also stay separate. For example, a list's `refresh-first`
read can finish without replacing a dirty form created in the same effect.
Vue still tracks values the effect reads directly, including `lifetime.active`.
If only a customer ID should replace the session, watch that ID explicitly
and dispose the old session in the watcher's cleanup.

Every registration receives its own fresh activation signal. A lifetime
signal spans inactive periods. Choose the signal appropriate to the work.
Final cleanup requiring fresh I/O must account for both signals being aborted.

`detach()` removes only that registration. The current activation signal
remains valid until its original period ends. `detach({ deactivate: true })`
removes it before aborting its signal and invoking deactivation, only if
the participant has entered and has yet to leave its active period. Neither
form invokes disposal. Removed registrations skip pending notifications.
Repetition is harmless. Once disposal commits, detach cannot suppress cleanup.

## Failures and control policies

Throws and returned promise rejections go to the owner's optional
[`onError`](../api/types/UiLifetimeOptions.md) with the callback phase.
The default uses the host's `reportError`, falling back to `console.error`.
Synchronous API misuse throws to the caller. An exception escaping a handler
is reported as a participant error. Other participants and cleanup continue.
Handle errors from detached asynchronous tasks yourself.

Controls opt in explicitly at construction. The binding associates their
final disposal with the owner. Independently disposing a control detaches it
while its owner is alive. Once the owner commits disposal, calling
`control.dispose()` from a synchronous observer, abort listener or another
participant leaves the control in its scheduled position. Its final
deactivation runs if active, before any disposal callback in the subtree.
A custom control disposal policy runs once after the decision is final and
before mandatory cleanup, regardless of the initiator. It cannot veto cleanup.
An unmounted borrowing view leaves the control alive. Borrowed dependencies
retain their own disposal contracts. See [control policies](../api/types/UiLifetimeParticipation.md).

## Participating controls

Pass the original `owner.bindings.lifetime` to a factory in the same Core
instance. A copy of its properties loses the association with the owner.
Use the factory's options object for `lifetime` and `lifetimePolicy`.
Record values and filters take these in a final optional argument.
All participating controls accept custom handlers. Only lists provide presets.

| Control | Default behavior with a binding |
| --- | --- |
| [Form](../api/functions/createUiFormControl.md) | Preserve draft, validation and submission through inactivity. Release field claims on disposal. |
| [List](../api/types/UiListOptions.md) | Keep reads explicit and let them finish in the background. Opt into activation refresh or cancellation of reads independently. |
| [Record value](../api/functions/createUiRecordValueControl.md), [list value](../api/functions/createUiListValueControl.md), [collection editor](../api/functions/createUiCollectionEditorControl.md) | Record owners release child field claims. List values release the row editors they own. A collection editor releases its projection and borrows the value. |
| [Collection filter](../api/functions/createUiCollectionFilter.md), [choice](../api/functions/createUiChoiceFilterControl.md), [range](../api/functions/createUiRangeFilterControl.md), [search filter](../api/functions/createUiSearchFilterControl.md) | End the editor session on disposal. Borrow the criterion source. |
| [Date](../api/functions/createUiDateControl.md), [time](../api/functions/createUiTimeControl.md), [date-time](../api/functions/createUiDateTimeControl.md) | Disable the temporal input binding on disposal. |
| [Entry](../api/functions/createUiEntryControl.md), [tree](../api/functions/createUiTreeControl.md), [search](../api/functions/createUiSearchControl.md) | Preserve existing load behavior and retire outstanding work on disposal. |
| [Tabs](../api/functions/createUiTabsControl.md), [expansion](../api/functions/createUiExpansionControl.md), [division](../api/functions/createUiDivisionControl.md) | Preserve presentation choices across activity changes. |
| [Modal](../api/functions/createUiModalControl.md), [drawer](../api/functions/createUiDrawerControl.md), [popover](../api/functions/createUiPopoverControl.md) | Start terminal cleanup on disposal. A removed presentation can independently interrupt a run. |
| [Navigation](../api/functions/createUiNavigationControl.md), [navigation drawer](../api/functions/createUiNavigationDrawerControl.md) | End the owner's requests and handoffs. Entries and borrowed navigation remain independently owned. |
| [Upload controller](../api/functions/createUiUploadController.md), [upload region](../api/functions/createUiUploadRegionControl.md) | The controller cancels its tasks. The region retires its own workflow and releases any field claim. It borrows the transfer controller. |

Create dependencies before borrowers so borrowers release first. For example,
create the list value, the projection, then the parent form. Let the list value
own its row editors exclusively. Avoid independently registering those editors
with another lifetime. For asynchronous controls, await the operation result
or the control's own disposal promise if further work depends on final cleanup.

## Verification

Switch between two dirty editors, refuse a close and then close one. Reopen
it cleanly without resetting the other. Deliver a late response from the
first opening and verify it has no effect on its replacement. In a nested
activity, deactivate the parent while a child is loading. Verify both
effective states, the child's retained request, abort ordering and a fresh
signal on return.
