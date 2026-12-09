# uninterface-navigation-focus-target

Suppresses the enclosing outline of a focused static navigation destination, such as the main
landmark reached after navigation or by a skip link.

## API

### Import

Load the [Core stylesheet](README.md#stylesheet-and-cascade) once in the application entry.

```ts
import '@uninterface/uninterface/style.css'
```

### Declaration

```css
.uninterface-navigation-focus-target:focus {
  outline: none;
}
```

### Applicability

| Item | Requirement |
| --- | --- |
| Host | The actual static navigation destination. Keep visible focus on buttons, links, editors, and keyboard-operated scroll regions. |
| Focus | The navigation owner moves focus after rendering. Use `tabindex="-1"` to allow programmatic focus while keeping a static landmark outside the normal Tab sequence. |
| Capability | `style.navigation-focus-target.v1` |

## Usage

```html
<main
  id="main-content"
  class="uninterface-navigation-focus-target"
  tabindex="-1"
  aria-labelledby="page-title"
>
  <h1 id="page-title">Records</h1>
  <a href="/records/new">Create record</a>
</main>
```

The navigation owner chooses when to call `focus()`, how to reveal the destination, and when to
preserve or restore an existing focus position. Supply the landmark and its accessible name
in the markup.

## Exact contract and scope

The selector applies while the marked element itself has focus. Descendant links and controls
keep their own focus indicators. Choose this treatment by the destination's purpose. Use
[`useUiFocusPresentation`](../functions/useUiFocusPresentation.md) for visible operational
focus on an interactive element or scroll region. Keep the two treatments on separate elements.

## Implementation responsibility

Backends preserve this treatment for static destinations and supply visible focus for operational
regions and descendant controls. A component that owns a static destination can apply the class
internally. The treatment requires an explicit choice for each host. [Focus guide](../../guides/focus-presentation.md#static-navigation-destinations) · [Backend contract](../backend/presentation.md#public-styling-classes)

## Observable verification

1. After navigation or a skip action, the intended destination remains `document.activeElement`, with no enclosing outline.
2. Tab reaches the appropriate next interactive descendant and displays its normal focus indicator; activation still works.
3. Focusing the separate scrolling region retains its visible backend indicator and keyboard scrolling.
4. The treatment works on direct entry, refresh and subsequent navigation, in light/dark and forced-colors modes; it does not introduce layout or scroll changes.
5. Removing the class restores the remaining focus-outline cascade. Unmarked elements and descendants retain their own styling.

DOM checks establish focus retention, selector scope and cascade behavior; browser checks establish actual paint, tab order and scrolling. Screen-reader announcements require separate assistive-technology verification. This treatment alone is not a claim of WCAG conformance.
