# UiTextStyleOptions

Options for [uiTextStyle](../functions/uiTextStyle.md), exported from
`@uninterface/uninterface`.

| Option | Values | Effect |
|---|---|---|
| `size` | [UiTextSize](UiTextSize.md) | Selects a theme size and its readable line height. |
| `weight` | [UiTextWeight](UiTextWeight.md) | Selects a theme font weight. |
| `tone` | `'muted'` | Uses the theme's readable secondary foreground. |
| `maxLines` | Positive safe integer | Limits the visible lines and draws an ellipsis on overflow. |

All options are optional. Each omitted option leaves that property to the
existing cascade. The binding creates no wrapper and preserves HTML semantics.
