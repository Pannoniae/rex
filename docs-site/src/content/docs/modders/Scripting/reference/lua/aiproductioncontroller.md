---
title: "aiProductionController"
description: "What the AI intends to build and recruit in ONE region."
slug: modders/scripting/reference/lua/aiproductioncontroller
titleCaseHeadings: false
---

What the AI intends to build and recruit in ONE region. Created when the faction takes the region and destroyed when it loses it; held as (faction, region) so a stale one reads nil rather than someone else's settlement.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `admiralBias` | `int`<br />read/write | Local recruitment bias towards admirals. |
| `aiFaction` | `aiFaction?`<br />read/write | The AI controller that owns this one. The write is refused - the member is `const` in the engine, bound when the controller was created. |
| `assassinBias` | `int`<br />read/write | Local recruitment bias towards assassins. |
| `autoManagePolicy` | `int`<br />read/write | What the region is being run as: 0 balanced, 1 finance, 2 military, 3 growth, 4 culture. Writing goes through the engine's own type setter so the controller's filters re-run; the troop specialty is left as it was. |
| `diplomatBias` | `int`<br />read/write | Local recruitment bias towards diplomats. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isAutoManaged` | `bool`<br />read/write | Whether this faction's production AI is running the settlement: while it is set the faction-wide controller counts the settlement in and issues build and recruit orders for it. Recomputed once per AI turn from who owns the settlement, so a written value holds for the rest of the current turn - which is the point. It does not touch the ten-turn counter that eventually retires the controller. |
| `isAutoManagedConstruction` | `bool`<br />read/write | Whether the AI may construct buildings here. |
| `isAutoManagedRecruitment` | `bool`<br />read/write | Whether the AI may recruit troops here. |
| `isAutoManagedTaxes` | `bool`<br />read/write | Whether the AI may set taxes and run the rest of the settlement mechanics here. Writing pushes the change into the settlement's own auto-manage flags too. |
| `merchantBias` | `int`<br />read/write | Local recruitment bias towards merchants. Medieval II only. |
| `priestBias` | `int`<br />read/write | Local recruitment bias towards priests. Medieval II only; reads 0 and refuses writes in Rome. ⚠ Older versions had this and `merchantBias` the wrong way round, so `priestBias` was writing the merchant slot and vice versa; here they mean what they say. |
| `regionID` | `int`<br />read/write | The region this controller runs. Immutable - the member is `const` in the engine, and the region is what the owning faction's controller lookup and this reference are both keyed by. |
| `settlement` | `settlementStruct?`<br />read/write | The settlement in that region. Immutable - `const` in the engine, and the link is two-way: the settlement points back at this controller. nil for a region without one. |
| `spyBias` | `int`<br />read/write | Local recruitment bias towards spies. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getConstructionValue

```
aiProductionController:getConstructionValue(type: int) -> int?
```

Read back a capability construction bias for this region.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a buildingCapability enum value. |

**Returns** `int?` — nil when the index is out of range.

### getExtraBias

```
aiProductionController:getExtraBias(type: int) -> int?
```

Read back a production hint.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a productionBias enum value. |

**Returns** `int?` — nil when the index is out of range.

### getRecruitmentValue

```
aiProductionController:getRecruitmentValue(type: int) -> int?
```

Read back a unit-category recruitment bias for this region.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a unitCategoryClass enum value. |

**Returns** `int?` — nil when the index is out of range.

### setConstructionValue

```
aiProductionController:setConstructionValue(type: int, value: int) -> bool
```

Set this region's bias towards constructing buildings that grant one capability. Overwritten from the faction-wide priorities at the start of each production pass, so the useful place to call it is `onSetProductionControllers`.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a buildingCapability enum value. |
| `value` | `int` |  |

**Returns** `bool` — false when the capability index is out of range.

### setExtraBias

```
aiProductionController:setExtraBias(type: int, value: int) -> bool
```

Set one of the region's production hints outright. The engine's own callers use fixed amounts (slight 50, normal 125, strong 200, very strong 300); this stores whatever you pass.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a productionBias (AI_PROD_HINT) enum value. |
| `value` | `int` |  |

**Returns** `bool` — false when the hint index is out of range - Rome has 14 hints, Medieval II 15.

### setRecruitmentValue

```
aiProductionController:setRecruitmentValue(type: int, value: int) -> bool
```

Set this region's bias towards recruiting one unit category.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | a unitCategoryClass enum value. |
| `value` | `int` |  |

**Returns** `bool` — false when the category is out of range.
