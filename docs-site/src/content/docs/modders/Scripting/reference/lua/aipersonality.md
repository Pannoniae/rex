---
title: "aiPersonality"
description: "A faction's global production controller: the build and recruit priorities every one of its regions is seeded from, plus the list of per-region controllers."
slug: modders/scripting/reference/lua/aipersonality
titleCaseHeadings: false
---

A faction's global production controller: the build and recruit priorities every one of its regions is seeded from, plus the list of per-region controllers.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiFaction` | `aiFaction?`<br />read/write | The AI controller that owns these priorities. The write is refused: back-pointer to whoever new'ed this controller, and every production controller under it reaches the faction through its own copy. |
| `aiPersonalityName` | `int`<br />read/write | The troop-production persona (smith, mao, genghis, stalin, napoleon, henry, caesar and the Medieval II additions). ⚠ this changes what the AI builds but NOT its sally and risk values, which were bound to a profile when the AI object was created. |
| `aiPersonalityType` | `int`<br />read/write | The building-production persona: 0 balanced, 1 religious, 2 trader, 3 comfort, 4 bureaucrat, 5 craftsman, 6 sailor, 7 fortified. Writing goes through the engine's own persona setter, which re-derives the faction-wide building priorities. |
| `aiProductionControllersNum` | `int`<br />read/write | How many per-region production controllers this faction runs - the index range for `getProductionController`. The write is refused: it is the length of that list, and each entry is a controller bound to one settlement and registered with it. A count carries no settlement, and dropping the tail would leave settlements pointing at deleted controllers. |
| `balancedPolicyNum` | `int`<br />read/write | How many of the faction's regions are being run as balanced production centres. Writable, and it is a bias knob rather than a count: its only reader compares it against the faction's region total to decide how badly the AI wants ANOTHER region of this type. ⚠ The engine maintains it incrementally and never recomputes it, so a written value is not overwritten - it also does not heal, and the bias lasts for the rest of the campaign. |
| `culturalPolicyNum` | `int`<br />read/write | How many regions are being run as culture and character centres. See `balancedPolicyNum` for what writing one does. |
| `financialPolicyNum` | `int`<br />read/write | How many regions are being run as financial centres. See `balancedPolicyNum` for what writing one does. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `growthPolicyNum` | `int`<br />read/write | How many regions are being run for population growth. See `balancedPolicyNum` for what writing one does. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `militaryPolicyNum` | `int`<br />read/write | How many regions are being run as military centres. See `balancedPolicyNum` for what writing one does. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getAgentValue

```
aiPersonality:getAgentValue(type: int) -> int?
```

Read back an agent recruitment bias.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a characterType enum value. |

**Returns** `int?` — nil when the index is out of range.

### getConstructionAgentValue

```
aiPersonality:getConstructionAgentValue(type: int) -> int?
```

Read back an agent construction bias.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a characterType enum value. |

**Returns** `int?` — nil when the index is out of range.

### getConstructionUnitValue

```
aiPersonality:getConstructionUnitValue(type: int) -> int?
```

Read back a unit-category construction bias.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a unitCategoryClass enum value. |

**Returns** `int?` — nil when the index is out of range.

### getConstructionValue

```
aiPersonality:getConstructionValue(type: int) -> int?
```

Read back a capability construction bias.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a buildingCapability enum value. |

**Returns** `int?` — nil when the index is out of range.

### getProductionController

```
aiPersonality:getProductionController(index: int) -> aiProductionController?
```

One of the faction's per-region production controllers, by index. The reference you get back is keyed by REGION, not by this index - the engine compacts the list whenever the faction loses a region, so the index is only good for the call.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. aiProductionControllersNum-1. |

**Returns** `aiProductionController?` — nil when the index is out of range.

### getRecruitmentValue

```
aiPersonality:getRecruitmentValue(type: int) -> int?
```

Read back a unit-category recruitment bias.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a unitCategoryClass enum value. |

**Returns** `int?` — nil when the index is out of range.

### setAgentValue

```
aiPersonality:setAgentValue(type: int, value: int) -> bool
```

Set the faction-wide bias towards recruiting one agent type.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a characterType enum value below CT_GENERAL. |
| `value` | `int` |  |

**Returns** `bool` — false when the agent type is out of range.

### setConstructionAgentValue

```
aiPersonality:setConstructionAgentValue(type: int, value: int) -> bool
```

Set the faction-wide bias towards constructing buildings that recruit one agent type.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a characterType enum value below CT_GENERAL. |
| `value` | `int` |  |

**Returns** `bool` — false when the agent type is out of range - Rome has four agents, Medieval II six.

### setConstructionUnitValue

```
aiPersonality:setConstructionUnitValue(type: int, value: int) -> bool
```

Set the faction-wide bias towards constructing buildings that recruit one unit category.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a unitCategoryClass enum value. |
| `value` | `int` |  |

**Returns** `bool` — false when the category is out of range.

### setConstructionValue

```
aiPersonality:setConstructionValue(type: int, value: int) -> bool
```

Set the faction-wide bias towards constructing buildings that grant one capability. This is the base the per-region controllers are re-seeded from at the start of the production pass.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a buildingCapability enum value. |
| `value` | `int` |  |

**Returns** `bool` — false when the capability index is out of range.

### setRecruitmentValue

```
aiPersonality:setRecruitmentValue(type: int, value: int) -> bool
```

Set the faction-wide bias towards recruiting one unit category.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a unitCategoryClass enum value. |
| `value` | `int` |  |

**Returns** `bool` — false when the category is out of range.
