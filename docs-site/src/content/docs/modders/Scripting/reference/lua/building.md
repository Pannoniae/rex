---
title: "building"
description: "One constructed building INSIDE a settlement."
slug: modders/scripting/reference/lua/building
titleCaseHeadings: false
---

One constructed building INSIDE a settlement. Not to be confused with `edbEntry`, which is the export_descr_buildings record this building is an instance of.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry`<br />read/write | The export_descr_buildings record this is an instance of. Writing is refused: the settlement files each building under its chain, so a building cannot change chain. `level` moves it within the chain; destroy and recreate it to change chain. |
| `factionID` | `int`<br />read/write | The faction whose version of this building this is - it picks the model and the card, not the owner. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hp` | `int`<br />read/write | Health as a percentage, 0-100. Writing repairs or damages by the difference, which is what keeps the defences' battle-damage table in step. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `level` | `int`<br />read/write | The building's level within its chain. Writing goes through the engine's level_set, which also stamps the creating faction (the model and card follow it) and seeds the pools the new level grants. |
| `settlement` | `settlementStruct`<br />read/write | The settlement this building is in. Writing is refused: it is a C++ reference fixed when the building was created, and the settlement owns the building - destroy it here and create it there instead. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getName

```
building:getName() -> string
```

The name of the building's current LEVEL.

**Returns** `string` — e.g. "large_stone_wall".

### getType

```
building:getType() -> string
```

The building CHAIN name from export_descr_buildings.

**Returns** `string` — e.g. "core_building".

### getUpkeep

```
building:getUpkeep() -> int
```

Current building maintenance per turn. Medieval II only; 0 on Rome.

**Returns** `int`
