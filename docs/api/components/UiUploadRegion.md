# UiUploadRegion

A visibly framed single-file acquisition region with backend-owned internal presentation.  Business authors select optional functions; they supply no internal component layout or content slots.

## API

### Import

```ts
import { UiUploadRegion } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `binding` | [`UiUploadRegionBinding`](../types/UiUploadRegionBinding.md) | Required | Acquisition/association owner; no v-model:file or upload-controller combination |
| `progress` | `boolean` | Upload support | Controls the integrated progress presentation. |
| `preview` | `boolean` | Retained destination | Controls the integrated preview. |
| `previewAlt` | `string` | File name | Accessible alternative for the integrated image preview. |
| `actions` | `readonly` [`UiUploadRegionAction`](../types/UiUploadRegionAction.md)`[]` | Supported actions | Optional business actions rendered by the region. |
| `accept` | `string` | Omitted | Native chooser file type hint. |
| `capture` | `'user' \| 'environment'` | Omitted | Native chooser capture hint. |
| `disabled` | `boolean` | `false` | Prevents user interactions with the region. |
| `readonly` | `boolean` | `false` | Prevents acquiring or changing the candidate while allowing available readonly operations. |
| `boundary` | `'input' \| 'dotted'` | `'input'` | Match the backend's ordinary input frame or explicitly request a dotted perimeter |
| `extent` | `'compact' \| 'regular' \| 'large' \| 'fill'` | regular | Requests a compact, regular, large or filling region. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

None.

### Events

| Event | Arguments | When it fires |
| --- | --- | --- |
| `file-rejected` | `(issue:` [`UiUploadIssue`](../types/UiUploadIssue.md)`)` | Reports each current chooser or drop rejection after the binding publishes the issue. Programmatic calls return their outcome. Blocked, cancelled, superseded and failed transfers have their own outcomes. [Acquisition guide](../../guides/files.md#observe-candidate-rejection) |

### Native listeners

| Listener or mode | Target | Behavior |
| --- | --- | --- |
| Supported DOM observations | Visible drop surface where supported | The visible drop surface can supply bubbling pointer observation where supported. Chooser and drop acquisition go through the binding. Use the component event for a rejected candidate and the binding for transfer outcomes. |

### Strategies

| Strategy | Logical target | Effect and precedence |
| --- | --- | --- |
| [`uiControlSize`](../strategies/uiControlSize.md) | `upload-region` | Affects the composed surface where the adapter consumes the query. Labels and feedback follow the owning [`UiField`](UiField.md#strategies). |

### Template refs

| Method | Signature | Behavior |
| --- | --- | --- |
| `focus` | `focus(): Promise<boolean \| null>` | Addresses the current mounted target. A missing, disabled or unattainable target returns `false`. See [focus results](../../guides/controls.md#focus). |

## Usage

```vue
<UiField :field="attachment" label="Profile image">
  <UiUploadRegion :binding="upload.bindings.region" accept="image/*" />
</UiField>
```

Requires backend `upload.region.v3` and `progress.bar.v1`. Use [`file-rejected`](#events) to observe chooser or drop rejection and the workflow binding to observe transfer or delivery outcomes. Exposes the existing `focus(): Promise<boolean | null>` handle. UiField supplies label/feedback integration; standalone usage supplies an accessible name through aria-label/aria-labelledby. A non-group UiField must match the factory binding's destination. Custom producers must preserve the same ownership contract. Multiple-file/directory acquisition and legacy model/controller props fail explicitly.

Tab reaches available chooser/actions directly, without an extra stop on the named group. The group remains a programmatic fallback when no action can accept focus. Backends may show ordinary area-chooser focus on the complete upload surface; separate recovery actions retain their own indicators. Enter and Space activate the chooser once.

A disabled region and its acquisition/actions cannot receive focus through Tab, pointer interaction or its focus handle (which returns false). Disabling a focused region releases its internal focus; recovery cannot restore focus there. Its whole surface visibly reflects disabled state using the backend's control treatment. Readonly remains distinct: available inspection/fallback focus and permitted Cancel remain possible. Blocked drops still prevent browser navigation.

The default boundary uses the backend input frame's corner shape and surface with its ordinary focus and disabled cues. The dotted mode keeps its perimeter across workflow states. Both modes accept eligible drops anywhere in the region and show feedback during drag-over.

Preset dimensions are backend-owned; current regular defaults are 8–12rem with no shared minimum. The full rectangle is named and never scrolls internally. Content must fit its allocation; hosts honor the [backend minimum sizes](../../contracts/upload-region.md#backend-minimum-allocation). Long names/error summaries may ellipsize while retaining full DOM text and title; essential actions must remain visible and operable. Optional functions create no reserved blank rows. `fill` requires a definite local Uninterface height offer; unsupported/unbounded hosts fail explicitly. Parent layout supplies width.

Presentation follows the workflow phase: ready shows the native chooser; active transfer shows file/progress/actions; retained success shows file/preview/removal. The chooser is absent while busy or occupied. Failure returns to a chooser plus one concise error and optional Retry. Service success returns to ready after handoff. There are no default instruction/status paragraphs. The preview owns its displayed filename, and progress has accessible naming/announcements without a repeated visible caption. See the [state table](../../contracts/upload-region.md#state-presentation).

## Ownership and implementation

[createUiUploadRegionControl](../functions/createUiUploadRegionControl.md) owns candidate/task/delivery coordination; the destination owns business value. [`UiUploadRegionBinding`](../types/UiUploadRegionBinding.md) includes associated descriptor, role, progress and guarded named actions. The region resolves those into backend data/callbacks; it never imports a backend-independent DOM tree.

Transfer failure and Retry reuse UiUploadProgress presentation inside the region; candidate rejection and delivery recovery remain separate. Backends own the themed boundary, optional progress/preview/action arrangement, trash removal, focus transitions and full-boundary dropping. Chooser activation is separate from independent actions. Uploading and association block both browse and drops, even when progress/preview are elsewhere. Blocked drops prevent browser navigation. Internal preview creates/releases only its own object URLs; hidden preview creates none. Task/controller lifetime survives view unmount. See the [file guide](../../guides/files.md) and [native fulfillment](../../contracts/upload-region.md#backend-fulfillment).

## Observable verification

Exercise retained and service workflows, optional functions independently, multi-file rejection, stale chooser results, failed preview locks, recovery and full-region dropping. Verify focus remains meaningful when actions disappear and descriptions point to existing IDs. Compare complete-region and neighboring geometry across states, sizes, locales and narrow allocations. Unit/DOM evidence does not certify browser geometry or native visual acceptance.

Compare the default boundary with UiInputFrame under the same theme. Check appearance, focus, disabled treatment and drag feedback in both boundary modes.

The retained preview is centered relative to the complete region. Removal uses a separately aligned icon-only trash button at the logical end (right in LTR), with a localized accessible name and hover title. The action must not shift the preview's center or overlap its content; removal remains keyboard operable and the preview remains accessibly named within the same region. With preview omitted, the filename occupies the centered content position.

## Stacking

`zOrder?: UiZOrder` requests outward stacking. See [dynamic stacking](../../guides/dynamic-z-order.md) for identity, scope, lifetime, backend rendering obligations and overlap checks.
