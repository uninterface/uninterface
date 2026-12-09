# uninterface-fill-height

Carries a definite height from an outer layout through a native wrapper to its content.

## API

### Import

Load the [Core stylesheet](README.md#stylesheet-and-cascade) once in the application entry.

```ts
import '@uninterface/uninterface/style.css'
```

### Declaration

```css
.uninterface-fill-height {
  height: 100%;
  min-height: 0;
}
```

### Applicability

| Item | Requirement |
| --- | --- |
| Host | A wrapper, such as `<main>`, that fills an outer layout's height allocation. |
| Containing block | Must provide a definite height for `height: 100%` to resolve. |
| Capability | `style.fill-height.v1` |

## Usage

```html
<main class="uninterface-fill-height" aria-labelledby="page-title">
  <h1 id="page-title">Records</h1>
  <!-- Render the content that uses the bounded height. -->
</main>
```

The zero minimum lets the wrapper shrink when the layout reduces its allocation. A nested
scroll region can use the resulting height and manage its own overflow. Omit the class when
the wrapper should grow with content. [`uninterface-fill-width`](uninterface-fill-width.md)
can be applied independently or on the same wrapper.

## Observable verification

Resize the outer layout and check that the wrapper fills the allocated height and can shrink
as the allocation decreases. With content that exceeds the available space, verify that the
intended scroll region owns scrolling.
