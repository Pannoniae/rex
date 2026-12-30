---
title: "aiFactionData"
description: "Per-faction weightings for an alternative campaign AI."
slug: modders/scripting/reference/lua/aifactiondata
titleCaseHeadings: false
---

Per-faction weightings for an alternative campaign AI. Stored and read back; no game system consumes these values yet. The rows exist so a mod's configuration code runs unchanged.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### setAidFactionFactor

```
aiFactionData:setAidFactionFactor(fac: factionStruct, factor: float) -> bool
```

Weight this faction's willingness to aid another. Stored and read back; no game system consumes these values yet.

| Parameter | Type | Description |
| --- | --- | --- |
| `fac` | `factionStruct` |  |
| `factor` | `float` |  |

**Returns** `bool` — false for a dead or null faction reference.

### setAidReligionFactor

```
aiFactionData:setAidReligionFactor(religionID: int, factor: float) -> bool
```

Weight this faction's willingness to aid a religion. Stored and read back; no game system consumes these values yet.

| Parameter | Type | Description |
| --- | --- | --- |
| `religionID` | `int` |  |
| `factor` | `float` |  |

**Returns** `bool` — false for a negative religion id.

### setSettlementFactor

```
aiFactionData:setSettlementFactor(sett: settlementStruct, factor: float) -> bool
```

Weight one settlement as a target or as something to defend. Stored and read back; no game system consumes these values yet. Keyed by the settlement's REGION, so two settlements in the same region share one slot - the last write wins.

| Parameter | Type | Description |
| --- | --- | --- |
| `sett` | `settlementStruct` |  |
| `factor` | `float` |  |

**Returns** `bool` — false for a dead or null settlement reference.

### setTargetFactionFactor

```
aiFactionData:setTargetFactionFactor(fac: factionStruct, factor: float) -> bool
```

Weight this faction's willingness to target another. Stored and read back; no game system consumes these values yet.

| Parameter | Type | Description |
| --- | --- | --- |
| `fac` | `factionStruct` | the faction to weight. |
| `factor` | `float` | 1.0 is neutral. |

**Returns** `bool` — false for a dead or null faction reference.

### setTargetReligionFactor

```
aiFactionData:setTargetReligionFactor(religionID: int, factor: float) -> bool
```

Weight this faction's willingness to target a religion. Stored and read back; no game system consumes these values yet.

| Parameter | Type | Description |
| --- | --- | --- |
| `religionID` | `int` |  |
| `factor` | `float` |  |

**Returns** `bool` — false for a negative religion id.
