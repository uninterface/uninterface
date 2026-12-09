# assertUiCapabilities

Checks that Core and a candidate backend meet explicit capability requirements.

## API

### Import

```ts
import { assertUiCapabilities } from '@uninterface/uninterface/backend'
```

### Declaration

```ts
import type { UiBackendDescriptor } from '@uninterface/uninterface/backend'

export declare function assertUiCapabilities(
  presentation: UiBackendDescriptor,
  required: readonly string[],
): void
```

### Parameters

| Parameter | Type | Meaning |
| --- | --- | --- |
| `presentation` | [`UiBackendDescriptor`](../types/UiBackendDescriptor.md) | The candidate backend descriptor. Its capabilities are combined with Core's. |
| `required` | `readonly string[]` | Exact capability identifiers required by the application. |

### Returns

| Return value | Meaning |
| --- | --- |
| `void` | Returns normally when all identifiers are available. Throws an error identifying missing capabilities or invalid theme metadata. |

## Usage

For the active assembly, business code uses `getUiRuntime().capabilities.require(...)` from core. The function unions [uiCoreCapabilities](../constants/uiCoreCapabilities.md) and `backend.capabilities`, then matches each required identifier exactly. It returns normally if all are present. Otherwise it throws an Error containing the backend name and missing identifiers. It neither substitutes capabilities nor returns a degraded configuration.

In this excerpt, `candidate` is the backend descriptor to check.

```ts
assertUiCapabilities(candidate, ['form.draft.v1', 'input.text.v1'])
```

Application setup and components call this function to validate the supplied requirement list. Checks compare explicit capability identifiers. Validate any additional dependency requirements explicitly in application assembly. See the [capability contract](../../contracts/capability.md).

Business/component authors must declare actual requirements, and backend authors must accurately declare support. Ordinary invalid form input uses field/form issues instead of this mechanism.

## Observable verification

Verify supported requirements succeed; an unsupported identifier fails loudly and names it. Build-time checking should catch known mismatches before a page runs.

Theme metadata is validated before matching: extension support claims must have semantic definitions and the shared baseline theme capability. See [theme colors](../../guides/theme-colors.md).
