# uninterface-body-margin0

Removes the document body's outer margin. Use it when the mounting application wants a body without browser-default margins, leaving intentional content insets to its inner layout or content areas.

## API

### Import

Load the [Core stylesheet](README.md#stylesheet-and-cascade) once in the application entry.

```ts
import '@uninterface/uninterface/style.css'
```

### Declaration

```css
body.uninterface-body-margin0 {
  margin: 0;
}
```

### Applicability

| Item | Requirement |
| --- | --- |
| Host | The document's `body`. An embedded application leaves this choice to the document owner. |
| Effect | Sets all four physical body margins to zero. Descendants keep their own margins and other styles. |
| Capability | `style.body-margin0.v1` |

## Usage

Apply the class to `body` in the application's HTML entry:

```html
<body class="uninterface-body-margin0">
  <div id="app"></div>
</body>
```

## Exact contract and scope

Body margin is independent of application hosting. Choose document or viewport hosting through
[`UiApp`](../components/UiApp.md), and use [`UiContent`](../components/UiContent.md) for intentional
insets inside the application. The remaining [cascade](README.md#stylesheet-and-cascade)
determines the body margin after class removal.

<a name="implementation-responsibility"></a>
<a name="composition-and-acceptance"></a>

## Observable verification

Check computed body margins with the class applied and after removal. Verify that body padding
and descendant styles are preserved and that the rule applies only to `body`. Confirm the
assembled production stylesheet contains the rule.
