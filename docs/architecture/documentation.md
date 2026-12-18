# Writing Uninterface documentation

Write for Vue developers implementing a business task, backend authors fulfilling a contract and
contributors maintaining the library. Documentation is part of a feature. Update its references,
guides and examples alongside the implementation.

## Choose the page by the reader's task

| Page | What the reader needs |
| --- | --- |
| Package README and index | Decide whether the package fits, find setup, choose a task or look up a symbol. |
| Setup or tutorial | Compatible versions, prerequisites, commands and expected results for a first working application. |
| Usage guide | A supported business composition, when to choose it, its inputs, ownership and recovery. |
| API reference | Exact imports, signatures, members, defaults and outcomes. |
| Shared contract | Business meaning, required behavior, implementation freedom and observable acceptance. |
| Backend documentation | Toolkit setup, native mappings, defaults and the limits of that backend. |

Keep one detailed explanation of each shared rule with its owner. Give readers enough context to
use each page and link directly to the full rule. Keep package-specific
prerequisites and instructions in their owning package. Link to the compatible
release of a companion package or name the exact document shipped with it.

### Backend package documentation

Core owns the shared setup procedure, APIs, contracts, usage examples, and
observable acceptance requirements. A backend README leads into its own
installation and configuration steps, then back to the applicable Core
quickstart step. Test this path from either package without the development
workspace. [Assembly protocol](../api/backend/assembly.md#static-assembly)

Keep backend material that helps a reader choose, install, configure, use,
or verify the adapter. Cover required hooks, stylesheet effects, supported
customization and native limitations where readers make those decisions.
Use the capability manifest for declared IDs. Consolidate backend feature
notes in the relevant guide or a section of an existing page.

Before retaining a backend section, identify the reader decision it changes.
Document a native default, configuration step, compatibility limit, or check
where it varies by adapter. Link to Core for shared behavior and procedures.
Keep package-local commands, export lists, and license notices with the
package that supplies them.

The Core [typography guide](../guides/typography.md) owns the shared font
imports, delivery and CSP requirements. Backend typography pages identify
the supplied font families, versions and licenses.

Document exact values when a public contract promises them or an application
needs them to configure or use the adapter. Keep incidental spacing and
derived dimensions in the implementation. Put a non-obvious invariant or
implementation rationale beside the code. Keep test-run evidence and design
history in PMO.

## Make a page easy to read and search

Use a descriptive title, a short opening and headings that follow the reader's task. Preserve stable
links when reorganizing existing material. Deep links to individual operations help readers of long
references. Use the same established term for the same concept and put exact identifiers, values and
commands in inline code. In a guide, lead with the common task and explain alternatives and failure
near the decision they affect.

Use a table for lookup or comparison. Put entries in semantic order when their sequence matters.
Otherwise put primary inputs or default content first, group related entries and use alphabetical
order for equivalent items. Place shared infrastructure props such as `zOrder` after the primary
API. Keep spatial slot order where it explains the composition.

For a literal default, show its exact value, such as `'content'` or `false`. Use **Omitted** when
the prop has no literal default and describe what happens on omission. Use **Required** or
**Required when …** for author obligations. A note after the props table can explain a rule
involving multiple inputs. [`UiSelect` example](../api/components/UiSelect.md#props)

## Document the shape and meaning of the API

Open a reference with what the symbol does. Follow it with `## API` and begin that section with
`### Import`. Show a copyable TypeScript import from the public entry point for the page's
audience. Use `import type` for types and interfaces. Show an alternative entry point when it
serves a distinct audience or setup. Keep imports with the examples that use them in usage guides.
Use H3 headings for the main API subsections.

For a grouped reference, start the API with imports from the relevant public entry
points. Give each symbol its own addressable heading, then place its declaration
and applicable tables beneath it. Use **Signature** for a supported JavaScript
call shape when it gives readers more detail than the published TypeScript types.

| Symbol | Main API content |
| --- | --- |
| Vue component | After Import, list Props, Slots, Events, Native listeners, Strategies and Template refs where exposed, with individually addressable entries. |
| Function or factory | Declaration with the public signatures and overloads. Follow with Type parameters and Parameters where applicable, and Returns. |
| Interface or type | Declaration with the public TypeScript shape, including short aliases. Add Type parameters, Fields, Values, Variants, or callable Parameters and Returns where applicable. |
| Class | Declaration followed by applicable Type parameters, Constructor, Properties, Methods, and Inherited behavior. |
| Constant | Declaration with the public value type. Use Value or Values for fixed values and catalogs, Properties for directly consumed members, Identity for shared objects, and Methods for operations. |
| Strategy | Declaration with the public factory type. Follow with Parameters, Returns, Accepted values, and Scope and resolution. |
| Styling class | Import the stylesheet, show the exact CSS rule in Declaration, and use Applicability for the host, prerequisites and capability ID. |

Use a fenced `ts` block for a TypeScript declaration and a fenced `css` block for a styling class.
Verify declarations against the public export or stylesheet. Explain defaults,
empty and invalid values, precedence, ownership, errors, observable results and cleanup where
applicable. Distinguish supported behavior, conditional support and recommendations. Give operations
stable subsection links. [Component example](../api/components/UiSelect.md#api) ·
[Type example](../api/types/UiTemporalRange.md#api) · [Constant example](../api/constants/uiTheme.md#api)

Use inline code for component and type names in links, as in
[`UiButton`](../api/components/UiButton.md) and [`UiThemeColor`](../api/types/UiThemeColor.md).
In tables and supported-component lists, link each named component or type to its
own API reference. Skip links back to the page itself. In prose, link the first
useful mention in an explanation. Keep code examples free of Markdown links.

Link named types in props, slot payloads, event arguments, parameters, return values,
fields, properties, method signatures and accepted values. Preserve the surrounding
TypeScript syntax in generics, unions and callback signatures.
Use relative links within the package and a verified public reference for companion packages.
[Button props](../api/components/UiButton.md#props) · [Date codec parameters](../api/functions/createUiDateCodec.md#parameters)

In a function's API section, list generic type parameters in declaration order under **Type
parameters** and explain what they represent, their constraints and their defaults as applicable.
Under **Parameters**, use **Parameter | Type | Meaning**. List arguments in call order.
Show the declared type and distinct overload types when the argument's type varies. Explain
what to pass, when it is required, and what omission does.
Describe inline option fields where needed. Under **Returns**, state what the result means,
including `void`, promise outcomes and overload-specific results. Omit the type-parameter or
parameter table when there are no such entries. Apply the same conventions to callable types and
to public methods. [Overload example](../api/functions/createUiDateTimeCodec.md)

Use those same tables for callable strategy factories. Describe each strategy's `value`
argument, link shared `options.scope` fields and explain the returned declaration. Under
**Accepted values**, describe the concrete choices or link the object or selector type. Under
**Scope and resolution**, identify consumers and explain default behavior, agreement, blocking
and fallback as applicable. Show how to attach a declaration in **Usage**.
[Strategy example](../api/strategies/uiFieldLabels.md#api)

For object types, use **Field | Type | Meaning** for named fields and callable members. Describe
each member's purpose, optionality, defaults and write restrictions where they affect use.
For unions, state which alternative exposes or requires each
field. Place cross-field constraints immediately below the table when it helps readers apply them
together. Link to the owning reference for inherited fields or named object alternatives.
[Temporal options example](../api/types/UiTemporalOptions.md)

For classes, start `## API` with `### Import` and a value import, then `### Declaration` and the
public TypeScript class declaration. Add H3s for **Type parameters**, **Constructor**,
**Properties**, **Methods**, and **Inherited behavior** as applicable. Use **Parameter | Type |
Meaning** for constructor inputs and **Field | Type | Meaning** for inline options. Use
**Property | Type | Meaning** for public instance or static properties and state which are
read-only. Apply the function conventions to method inputs and returns. For error classes,
explain the class-specific properties and how consumers handle the inherited message and cause.
[Class example](../api/classes/UiFormSubmissionError.md#api)

For styling classes, show the stylesheet side-effect import under **Import** and the exact
selector and rule under **Declaration**. Use an **Item | Requirement** table under
**Applicability**. Follow with a small HTML example and observable checks for the class's
effect. Keep shared loading, cascade and capability guidance in the category index.
[Styling-class example](../api/styling-classes/uninterface-navigation-focus-target.md#api)

## Show a supported result

Use a short snippet when code makes a rule clearer. Identify assumed inputs, imports and owner
context when showing an excerpt. A complete example includes its dependencies, lifecycle and
observable outcome. Keep runnable examples as source files where practical. Demonstrate meaningful
failure and recovery for workflows where either affects the business task. [Application examples](../examples/README.md)

Use Mermaid selectively for ownership or lifecycle explanations. Keep the essential relationships
in prose so readers can follow them in any Markdown viewer. Use tables with clear headers and
readable multiline signatures. Dense API references can assume a sufficiently wide reader.
[Collection ownership diagram](../guides/collection-views.md#ownership-and-authoring)

## Verify before completion

Check the owning reference and dependent pages against the public declaration, implemented behavior,
adopted contract and documented version. Type-check or run representative examples as appropriate.
The workspace's `pnpm check:docs` compares the TypeScript declaration blocks for individual
functions and strategy factories with their public exports. Include the type imports those
declarations need. Check the table descriptions against the API contract and implementation.
Check links, anchors and package boundaries. When a package ships documentation, verify that the
linked material exists in the artifact. Public documentation describes what is supported and how
readers can verify it. Keep project plans and test-run results in the project's internal records.
