# UiRuntime

The read-only result of [getUiRuntime](../functions/getUiRuntime.md). Use it to pass runtime information to a consumer.

## API

### Import

```ts
import type { UiRuntime } from '@uninterface/uninterface'
```

### Declaration

```ts
import type { UiThemeColor } from '@uninterface/uninterface'
import type {
  UiDefaultThemeColor,
  UiThemeColorDefinition,
} from '@uninterface/uninterface/theme'

export interface UiRuntime {
  readonly core: {
    readonly packageName: string
    readonly version: string
  }
  readonly backend: {
    readonly packageName: string
    readonly name: string
    readonly description: string
    readonly version: string
    readonly dependencies: readonly {
      readonly packageName: string
      readonly version: string
    }[]
  }
  readonly theme: {
    readonly colors: {
      readonly defaults: readonly UiDefaultThemeColor[]
      readonly extensions: Readonly<Record<string, UiThemeColorDefinition>>
      readonly supported: readonly UiThemeColor[]
    }
  }
  readonly capabilities: {
    readonly all: readonly string[]
    has(capability: string): boolean
    require(capabilities: readonly string[]): void
  }
}
```

### Fields

| Field | Type | Meaning |
| --- | --- | --- |
| `core.packageName` | `string` | Core package identity and version |
| `core.version` | `string` | Core package identity and version |
| `backend.packageName` | `string` | Adapter package identity |
| `backend.name` | `string` | Human-readable backend name |
| `backend.description` | `string` | Adapter package description |
| `backend.version` | `string` | Adapter package version |
| `backend.dependencies` | `readonly { readonly packageName: string; readonly version: string }[]` | Read-only array of packageName/version records for relevant underlying toolkits |
| `theme.colors.defaults` | `readonly` [`UiDefaultThemeColor`](UiDefaultThemeColor.md)`[]` | Six baseline roles, as readonly [`UiDefaultThemeColor`](UiDefaultThemeColor.md)[] |
| `theme.colors.extensions` | `Readonly<Record<string,` [`UiThemeColorDefinition`](UiThemeColorDefinition.md)`>>` | Frozen map of declared extension definitions, including any declared but unsupported roles |
| `theme.colors.supported` | `readonly` [`UiThemeColor`](UiThemeColor.md)`[]` | Readonly [`UiThemeColor`](UiThemeColor.md)[] containing defaults plus implemented extensions |
| `capabilities.all` | `readonly string[]` | Frozen array of unique core/backend capability identifiers |
| `capabilities.has` | `(capability: string) => boolean` | Whether that exact capability is present |
| `capabilities.require` | `(capabilities: readonly string[]) => void` | Throw if any requirement is unmet |
| `core` | `{ readonly packageName: string; readonly version: string; }` | Read-only. Package identity and version of the assembled core. |
| `backend` | `{ readonly packageName: string; readonly name: string; readonly description: string; readonly version: string; readonly dependencies: readonly { readonly packageName: string; readonly version: string; }[]; }` | Read-only. Adapter identity, description, version and reported toolkit dependencies. |
| `theme` | `{ readonly colors: { readonly defaults: readonly` [`UiDefaultThemeColor`](UiDefaultThemeColor.md)`[]; readonly extensions: Readonly<Record<string,` [`UiThemeColorDefinition`](UiThemeColorDefinition.md)`>>; readonly supported: readonly` [`UiThemeColor`](UiThemeColor.md)`[]; }; }` | Read-only. Semantic color vocabulary supported by the assembly. |
| `capabilities` | `{ readonly all: readonly string[]; has(capability: string): boolean; require(capabilities: readonly string[]): void; }` | Read-only. Capability inventory and exact-ID lookup and requirement checks. |

## Usage

All nested objects and arrays are read-only and frozen at runtime. Metadata reflects one static assembly; it is not a Vue ref or reactive theme selector. No controls, render functions or backend component registry are exposed. The only functions inspect or assert capabilities; they do not alter the assembly.

Adapter and toolkit versions are distinct: `backend.version` identifies the adapter, while `backend.dependencies` identifies relevant underlying toolkits and their versions. An independent implementation may have an empty dependency list. Definitions describe theme vocabulary, while supported lists only implemented roles. Accessing theme.colors on a backend lacking theme.colors.v1 throws rather than claiming a palette.
