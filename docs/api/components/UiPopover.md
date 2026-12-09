# UiPopover

Hosts an anchored interaction with arbitrary content. The backend must support `popover.v1`. See [drawers and popovers](../../guides/drawers-and-popovers.md).

## API

### Import

```ts
import { UiPopover } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `control` | [`UiOverlayControl`](../types/UiOverlayControl.md)`<T>` | Required | Owner of the popover run and result. |
| `title` | `string` | Omitted | Visible title and accessible name. Supply a nonempty aria-label when omitted. |
| `closeOn` | `readonly` [`UiOverlayCloseTrigger`](../types/UiOverlayCloseTrigger.md)`[]` | `['escape', 'outside', 'trigger']` | Enabled dismissal routes. An explicit array replaces the defaults. |
| `modal` | `boolean` | `false` | Blocks outside interaction when true. Fixed for the mount. |
| `placement` | [`UiPopoverPlacement`](../types/UiPopoverPlacement.md) | `'bottom'` | Preferred side of the anchor. Start and end follow writing direction. |
| `align` | [`UiPopoverAlign`](../types/UiPopoverAlign.md) | `'start'` | Requested alignment along the anchor. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Ordinary host stacking plus an owned popup, or a new surface for a modal run. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `host` | `{ buttonTrigger: Record<string, any>; anchor: Record<string, any>; }` | Required trigger and anchor attachment. Forward buttonTrigger to one real button. The trigger anchors the popup unless a separate anchor is supplied. |
| `default` | `{ session:` [`UiOverlaySession`](../types/UiOverlaySession.md)`<T>; }` | Main popover body for the active session. |
| `header-extra` | `{ session:` [`UiOverlaySession`](../types/UiOverlaySession.md)`<T>; }` | Content beside the heading for the active session. |
| `actions` | `{ session:` [`UiOverlaySession`](../types/UiOverlaySession.md)`<T>; }` | Footer actions in the shared action layout. Use actions or footer. |
| `footer` | `{ session:` [`UiOverlaySession`](../types/UiOverlaySession.md)`<T>; }` | Custom footer composition. Use footer or actions. |

### Events

None.

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Authored host and popup content | The authored host owns trigger listeners. Attach content interaction to elements inside the popup slots. Lifecycle and cancellation use the run control. |

### Strategies

None.

## Usage

See [Props](#props) for control, placement and dismissal options.

Required attachment is expressed through the host slot's `{ buttonTrigger, anchor }` bindings. Forward buttonTrigger to one actual button; its event handler starts the business component's run. The trigger is the default anchor. Forward anchor to a different actual element only when placement should follow that element instead. Bindings do not inspect opaque component internals or supply coordinates. Exactly one target per supplied binding is allowed. Programmatic invocation still needs a connected anchor. Anchor removal or hiding under hidden/inert ends the unpresentable run with an error, including cleanup; a close guard cannot preserve an unusable attachment.

Default, header-extra, actions and footer slots receive `{ session }`; actions and footer are mutually exclusive. Supply arbitrary controls/forms as content; ordinary Tab behavior remains. Use UiMenu or choice controls when menu/selection keyboard semantics are required. UiTooltip remains noninteractive.

The backend may flip the preferred side and constrain size/position to the visual viewport. Placement follows scrolling, resizing and moving anchors. Exact offsets, native styling and arrow decoration are implementation-owned. Arrow-capable native backends retain their arrows; the arrow follows resolved placement and viewport adjustment rather than merely the requested side. Consumers do not supply arrow markup or CSS. See the [native arrow principle](../../guides/design-principles.md#native-arrows-on-anchored-surfaces) for composition scope and verification. Parent modal/overlay hosting keeps owned controls within the interaction. Nonmodal outside dismissal preserves focus on an outside destination; explicit closure restores the invoker when focus remained inside. Modal presentation additionally traps focus and locks background scrolling. Body content scrolls independently of header/footer.

There is no v-model open owner. Lifecycle hooks belong inside control.run(), ordinarily encapsulated in a reusable business component exposing a simple async method. Content mounts once per presented run and unmounts before teardown. Caller-owned controls can retain data beyond that lifetime. All enabled dismissal routes use the same beforeClose policy; completion and explicit cancellation remain available independently of closeOn. Teardown/deactivation interrupts the run.

Verify connected/separate anchors, name and ARIA relationships, trigger reactivation without duplicate runs, all outcomes, denied dismissal, stale callbacks, modal versus nonmodal operation, nested child popups/dialogs and focus return. DOM tests cover supporting backends; actual placement, clipping, keyboard navigation and zoom require browser acceptance.
