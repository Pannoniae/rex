---
title: "RegionProductionAi"
description: "What the AI intends to build and recruit in ONE region."
slug: modders/scripting/reference/squirrel/regionproductionai
titleCaseHeadings: false
---

What the AI intends to build and recruit in ONE region. Held as (faction, region), so a controller for a region the faction has lost reads null.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `admiralBias` | `int`<br />read/write | Local recruitment bias towards admirals. |
| `aiFaction` | `FactionAi?`<br />read-only | The AI controller that owns this one. |
| `assassinBias` | `int`<br />read/write | Local recruitment bias towards assassins. |
| `diplomatBias` | `int`<br />read/write | Local recruitment bias towards diplomats. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `mayBuild` | `bool`<br />read/write | Whether the AI may construct buildings here. |
| `mayManageMechanics` | `bool`<br />read/write | Whether the AI may set taxes and run the settlement mechanics here. |
| `mayRecruit` | `bool`<br />read/write | Whether the AI may recruit troops here. |
| `merchantBias` | `int`<br />read/write | Local recruitment bias towards merchants. Medieval II only. |
| `priestBias` | `int`<br />read/write | Local recruitment bias towards priests. Medieval II only; reads 0 in Rome. |
| `productionType` | `int`<br />read/write | 0 balanced, 1 finance, 2 military, 3 growth, 4 culture. Writing re-runs the controller's own filters. |
| `regionId` | `int`<br />read-only | The region this controller runs. |
| `settlement` | `Settlement?`<br />read-only | The settlement in that region, or null if it has none. |
| `spyBias` | `int`<br />read/write | Local recruitment bias towards spies. |
| `underControl` | `bool`<br />read/write | Whether this faction's production AI is running the settlement: while it is set the faction-wide controller counts the settlement in and issues build and recruit orders for it. Recomputed once per AI turn from who owns the settlement, so a written value holds for the rest of the current turn. It does not touch the ten-turn counter that eventually retires the controller. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### buildBias

```
RegionProductionAi.buildBias(capability: int) -> int?
```

Read it back.

| Parameter | Type | Description |
| --- | --- | --- |
| `capability` | `int` |  |

**Returns** `int?`

### hint

```
RegionProductionAi.hint(hint: int) -> int?
```

Read a production hint back.

| Parameter | Type | Description |
| --- | --- | --- |
| `hint` | `int` |  |

**Returns** `int?`

### isValid

```
RegionProductionAi.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### recruitBias

```
RegionProductionAi.recruitBias(unitCategory: int) -> int?
```

Read it back.

| Parameter | Type | Description |
| --- | --- | --- |
| `unitCategory` | `int` |  |

**Returns** `int?`

### setBuildBias

```
RegionProductionAi.setBuildBias(capability: int, value: int) -> bool
```

This region's bias towards constructing buildings that grant one capability. Re-seeded from the faction-wide value each production pass, so the useful place to call it is the setProductionControllers hook.

| Parameter | Type | Description |
| --- | --- | --- |
| `capability` | `int` |  |
| `value` | `int` |  |

**Returns** `bool` — false when the index is out of range.

### setHint

```
RegionProductionAi.setHint(hint: int, value: int) -> bool
```

Set one of the region's production hints outright. The engine's own callers use fixed amounts (slight 50, normal 125, strong 200, very strong 300).

| Parameter | Type | Description |
| --- | --- | --- |
| `hint` | `int` | an AI_PROD_HINT index. |
| `value` | `int` |  |

**Returns** `bool` — false when the index is out of range - Rome has 14 hints, Medieval II 15.

### setRecruitBias

```
RegionProductionAi.setRecruitBias(unitCategory: int, value: int) -> bool
```

This region's bias towards recruiting one unit category.

| Parameter | Type | Description |
| --- | --- | --- |
| `unitCategory` | `int` |  |
| `value` | `int` |  |

**Returns** `bool`
