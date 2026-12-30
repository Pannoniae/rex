---
title: "FactionProductionAi"
description: "A faction's global production controller: the build and recruit priorities every region is seeded from, plus the per-region controllers."
slug: modders/scripting/reference/squirrel/factionproductionai
titleCaseHeadings: false
---

A faction's global production controller: the build and recruit priorities every region is seeded from, plus the per-region controllers.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiFaction` | `FactionAi?`<br />read-only | The AI controller that owns these priorities. |
| `balancedRegionCount` | `int`<br />read/write | Regions being run as balanced centres. Writable, and it behaves as a bias knob rather than a count: its only reader compares it against the faction's region total to decide how badly the AI wants another region of this type. The engine maintains it incrementally and never recomputes it, so a written value is neither overwritten nor healed - the bias lasts. |
| `buildingPersona` | `int`<br />read/write | Building-production persona: 0 balanced, 1 religious, 2 trader, 3 comfort, 4 bureaucrat, 5 craftsman, 6 sailor, 7 fortified. |
| `culturalRegionCount` | `int`<br />read/write | Regions being run as culture centres. See balancedRegionCount. |
| `financialRegionCount` | `int`<br />read/write | Regions being run as financial centres. See balancedRegionCount. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `growthRegionCount` | `int`<br />read/write | Regions being run for population growth. See balancedRegionCount. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `militaryRegionCount` | `int`<br />read/write | Regions being run as military centres. See balancedRegionCount. |
| `regionControllerCount` | `int`<br />read-only | How many per-region production controllers this faction runs. |
| `troopPersona` | `int`<br />read/write | Troop-production persona. Changes what the AI builds but NOT its sally and risk values, which were bound when the AI object was created. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### agentBias

```
FactionProductionAi.agentBias(agentType: int) -> int?
```

Read it back.

| Parameter | Type | Description |
| --- | --- | --- |
| `agentType` | `int` |  |

**Returns** `int?`

### buildBias

```
FactionProductionAi.buildBias(capability: int) -> int?
```

Read back a capability construction bias.

| Parameter | Type | Description |
| --- | --- | --- |
| `capability` | `int` |  |

**Returns** `int?` — null when out of range.

### buildForAgentBias

```
FactionProductionAi.buildForAgentBias(agentType: int) -> int?
```

Read it back.

| Parameter | Type | Description |
| --- | --- | --- |
| `agentType` | `int` |  |

**Returns** `int?`

### buildForUnitBias

```
FactionProductionAi.buildForUnitBias(unitCategory: int) -> int?
```

Read it back.

| Parameter | Type | Description |
| --- | --- | --- |
| `unitCategory` | `int` |  |

**Returns** `int?`

### isValid

```
FactionProductionAi.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### recruitBias

```
FactionProductionAi.recruitBias(unitCategory: int) -> int?
```

Read it back.

| Parameter | Type | Description |
| --- | --- | --- |
| `unitCategory` | `int` |  |

**Returns** `int?`

### regionController

```
FactionProductionAi.regionController(index: int) -> RegionProductionAi?
```

One per-region production controller by index. The reference is keyed by region, not by the index - the engine compacts the list when the faction loses a region.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. regionControllerCount-1. |

**Returns** `RegionProductionAi?` — null when out of range.

### setAgentBias

```
FactionProductionAi.setAgentBias(agentType: int, value: int) -> bool
```

Faction-wide bias towards recruiting one agent type.

| Parameter | Type | Description |
| --- | --- | --- |
| `agentType` | `int` |  |
| `value` | `int` |  |

**Returns** `bool`

### setBuildBias

```
FactionProductionAi.setBuildBias(capability: int, value: int) -> bool
```

Faction-wide bias towards constructing buildings that grant one capability. The per-region controllers are re-seeded from this each production pass.

| Parameter | Type | Description |
| --- | --- | --- |
| `capability` | `int` | a buildingCapability index. |
| `value` | `int` |  |

**Returns** `bool` — false when the index is out of range.

### setBuildForAgentBias

```
FactionProductionAi.setBuildForAgentBias(agentType: int, value: int) -> bool
```

Faction-wide bias towards buildings that recruit one agent type.

| Parameter | Type | Description |
| --- | --- | --- |
| `agentType` | `int` |  |
| `value` | `int` |  |

**Returns** `bool`

### setBuildForUnitBias

```
FactionProductionAi.setBuildForUnitBias(unitCategory: int, value: int) -> bool
```

Faction-wide bias towards buildings that recruit one unit category.

| Parameter | Type | Description |
| --- | --- | --- |
| `unitCategory` | `int` |  |
| `value` | `int` |  |

**Returns** `bool`

### setRecruitBias

```
FactionProductionAi.setRecruitBias(unitCategory: int, value: int) -> bool
```

Faction-wide bias towards recruiting one unit category.

| Parameter | Type | Description |
| --- | --- | --- |
| `unitCategory` | `int` |  |
| `value` | `int` |  |

**Returns** `bool`
