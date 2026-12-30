---
title: "battleResidence"
description: "The settlement, fort or camp the battle is being fought over."
slug: modders/scripting/reference/lua/battleresidence
titleCaseHeadings: false
---

The settlement, fort or camp the battle is being fought over. The `battleBuildings` members are registered on this type as well, because the building list lives here - `res.battleBuildings.buildingCount` and `res.buildingCount` are the same call. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `alliance` | `int`<br />read-only | Which alliance holds it. The same information is on `buildingBattle.alliance`. |
| `battleBuildings` | `battleResidence?`<br />read-only | The `battleBuildings` object. It IS the residence - the building list lives on it - so this hands back the same reference, and that type's four members are registered here too. |
| `buildingCount` | `int`<br />read/write | How many battle buildings this residence has - walls, towers, gates and majors together. Not writable: it is the length of the building list, and a building is a model, a collision hull and a node in the traversable network. |
| `faction` | `factionStruct?`<br />read/write | The faction that holds it. Not writable: the owner is set once, together with the residence's alliance index, its allies mask and the owner stamped on every building in it - and the alliance index is the half the gates, the towers and the building-ownership manager actually read every pass. Write `buildingBattle.faction` and `buildingBattle.alliance` per building instead. |
| `fortInfo` | `fortBattleInfo?`<br />read/write | The fort, as a read-only table with six keys, or nil when this residence is not a fort. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isUsed` | `bool`<br />read/write | Whether this residence slot holds anything. Not writable: it is the slot's occupancy bit, and the manager allocates residences by it. |
| `perimeterCount` | `int`<br />read/write | How many concentric wall rings it has. Medieval II only; reads 0 in Rome, which has no perimeter concept. Not writable: a perimeter is a wall ring plus its buildings, weak points, defences and street positions, and UpdatePerimeters builds all of them together. |
| `plazaData` | `plazaData?`<br />read/write | The capture point at the centre of the settlement, or nil when there is none. |
| `settlement` | `settlementStruct?`<br />read/write | The campaign settlement, or nil for a fort, a camp or a custom battle. Not writable: the residence's buildings, outline, spawn positions and perimeters were all constructed from that settlement's plan. |
| `settlementGateDestroyed` | `int`<br />read/write | Non-zero once a gate has been destroyed. Same one-way rule as `settlementWallsBreached`. |
| `settlementWallsBreached` | `int`<br />read/write | Non-zero once the walls have been breached. Writing a non-zero value sets it; writing 0 is refused, because the engine's flag is one-way. |
| `streetPositionCount` | `int`<br />read-only | How many street deployment slots the settlement has. ⚠ This is the GLOBAL slot list, not just this residence's. Medieval II only. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getBuilding

```
battleResidence:getBuilding(index: int) -> buildingBattle?
```

A battle building by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. buildingCount-1. |

**Returns** `buildingBattle?` — nil when the index is out of range.

### getPerimeter

```
battleResidence:getPerimeter(index: int) -> perimeterBuildings?
```

One wall ring, as a read-only table: `buildingCount`, a ONE-BASED array of its buildings, and a 0-based `getBuilding(i)`. Medieval II only - nil in Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. perimeterCount-1. |

**Returns** `perimeterBuildings?` — nil when the ring is empty or out of range.

### getStreetPosition

```
battleResidence:getStreetPosition(index: int) -> streetPosition?
```

A street deployment slot, 0-based, as a read-only table with four keys. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. streetPositionCount-1. |

**Returns** `streetPosition?` — nil when out of range, or in Rome.
