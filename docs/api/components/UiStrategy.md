# UiStrategy

A renderless logical attachment boundary for presentation strategies.  No backend view or stylesheet is needed for the boundary itself.

## API

### Import

```ts
import { UiStrategy } from '@uninterface/uninterface'
```

### Props

| Prop | Type | Default | Meaning |
| --- | --- | --- | --- |
| `use` | [`UiStrategyDeclaration`](../types/UiStrategyDeclaration.md) `\| readonly` [`UiStrategyDeclaration`](../types/UiStrategyDeclaration.md)`[]` | Omitted | Attaches presentation preferences that participate in logical descendant queries. |
| `block` | [`UiStrategyBlock`](../types/UiStrategyBlock.md) `\| readonly` [`UiStrategyBlock`](../types/UiStrategyBlock.md)`[]` | Omitted | Stops incoming family or query contributions at the attachment node. Local and descendant declarations remain eligible. |
| `zOrder` | [`UiZOrder`](../types/UiZOrder.md) | Omitted | Outward stacking identity. [Stacking](../../guides/dynamic-z-order.md) |

### Slots

| Slot | Slot props | Use and fallback |
| --- | --- | --- |
| `default` | None | Content in the logical strategy scope. Multiple roots are supported. |

### Events

None.

### Native listeners

None. This declaration has no native listener target. Attach observations to the rendered host or authored slot content.

### Strategies

None. `use` declarations and `block` barriers apply to logical descendants through the [shared strategy contract](../../contracts/strategy.md#logical-scope-and-limits).

## Usage

```vue
<UiStrategy :block="uiControlSizeQuery" :use="uiControlSize(0)">
  <RecordEditor />
  <UiButton>Save</UiButton>
</UiStrategy>
```

An empty declaration or barrier array adds nothing. The boundary requires core `strategy.scope.v1`. Blocking affects incoming contributions only, including at the attachment node. Local and descendant declarations remain eligible. Array order gives no priority.

Per-declaration scope limits belong to factory arguments. See the [strategy contract](../../contracts/strategy.md) for identities, depth, target roles, stopping, support filtering, agreement and defaults. Use and block react reactively without remounting children. Native wrappers are transparent; Teleport retains logical ancestry. Backends fulfill presentation intent according to the shared [principle](../../contracts/strategy.md#strategy-intent-and-backend-fulfillment); invalid declarations and unexpected implementation errors propagate. Strategies do not alter field values or business rules.

Core provides scope transport and barriers. Backends/custom participants query only supported concerns and implement resulting decisions; arbitrary third-party content does not receive effects automatically. Verify no added element, sibling isolation, reactive instance/draft/focus retention, transparent wrappers, Teleport, incoming blocking and local reintroduction.

See the [usage guide](../../guides/strategies.md) for common/custom authoring examples.

## Stacking

`zOrder?: UiZOrder` describes outward stacking. Its renderless scope projects onto its rendered roots without adding a layout wrapper. See [dynamic stacking](../../guides/dynamic-z-order.md) for scope, lifetime, pending refs and observable overlap checks. Core owns order; the backend owns rendering targets.
