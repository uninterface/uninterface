# Public styling classes

These public CSS classes are application-integration utilities supplied by Uninterface Core.
Apply each class to its documented host. The rules take effect as soon as the stylesheet loads.

## Class reference

| Class | Target | Effect | Required capability |
|---|---|---|---|
| [uninterface-body-margin0](uninterface-body-margin0.md) | `body` | Sets all four margins to zero | `style.body-margin0.v1` |
| [uninterface-fill-height](uninterface-fill-height.md) | Wrapper with a bounded height allocation | Sets `height: 100%` and `min-height: 0` | `style.fill-height.v1` |
| [uninterface-fill-width](uninterface-fill-width.md) | Wrapper with a bounded width allocation | Sets `width: 100%` and `min-width: 0` | `style.fill-width.v1` |
| [uninterface-navigation-focus-target](uninterface-navigation-focus-target.md) | Explicit static navigation destination while focused | Suppresses its enclosing outline while retaining focus and descendant indicators | `style.navigation-focus-target.v1` |

## Stylesheet and cascade

Import `@uninterface/uninterface/style.css` once in the application entry. Core marks the
stylesheet as a side effect so bundlers retain the import. The classes work with plain HTML
before a Vue application mounts. [Project setup](../../getting-started.md)

The rules use normal CSS specificity and cascade order. Higher-priority application rules
can override them. Removing a class leaves the remaining styles in effect. Core owns the public
selectors and rules. Backends fulfill toolkit-specific presentation through their own selectors
and preserve the public rules on the documented hosts. [Backend authoring contract](../backend/presentation.md#public-styling-classes)

## Capability requirements

Declare the listed capability in application requirements when the application depends on that
class. Capability checks confirm the declaration from Core. Add the requirement explicitly for
an HTML class and verify stylesheet loading in the assembled application. [Core capability identifiers](../constants/uiCoreCapabilities.md#values)
