# uninterface-fill-width

Carries a width allocation from an outer layout through a native wrapper to its content.

## API

### Import

Load the [Core stylesheet](README.md#stylesheet-and-cascade) once in the application entry.

```ts
import '@uninterface/uninterface/style.css'
```

### Declaration

```css
.uninterface-fill-width {
  width: 100%;
  min-width: 0;
}
```

### Applicability

| Item | Requirement |
| --- | --- |
| Host | A native wrapper that fills the width offered by its layout. |
| Containing block | Supplies the width against which `width: 100%` resolves. |
| Capability | `style.fill-width.v1` |

## Usage

```html
<section class="uninterface-fill-width" aria-labelledby="results-title">
  <h2 id="results-title">Results</h2>
</section>
```

The zero minimum lets the wrapper shrink below its content's minimum width in a constrained
layout. Long content follows the wrapper's existing wrapping and overflow rules. Apply
[`uninterface-fill-height`](uninterface-fill-height.md) independently for a height allocation.

## Observable verification

Narrow the containing layout with long content and siblings present. Check that the wrapper
can shrink and that wrapping or scrolling occurs in the intended region.
