---
title: "BattleResidence"
description: "The settlement, fort or camp the battle is being fought over, and the list of its battle buildings."
slug: modders/scripting/reference/squirrel/battleresidence
titleCaseHeadings: false
---

The settlement, fort or camp the battle is being fought over, and the list of its battle buildings. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `alliance` | `int`<br />read-only | Which side holds it. |
| `buildingCount` | `int`<br />read-only | How many battle buildings it has. Not writable: it is the length of the building list, and a building is a model, a collision hull and a node in the traversable network. |
| `faction` | `Faction?`<br />read-only | The faction that holds it. Not writable: the owner is set once, together with the residence's alliance index, its allies mask and the owner stamped on every building in it - and the alliance index is the half the gates, the towers and the building-ownership manager actually read every pass. Write `buildingBattle.faction` and `buildingBattle.alliance` per building instead. |
| `gateDestroyed` | `int`<br />read/write | Non-zero once a gate is destroyed. Same one-way rule. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isUsed` | `bool`<br />read-only | Whether this slot holds anything. Not writable: it is the slot's occupancy bit, and the manager allocates residences by it. |
| `perimeterCount` | `int`<br />read-only | How many concentric wall rings. Medieval II only; 0 in Rome. Not writable: a perimeter is a wall ring plus its buildings, weak points, defences and street positions, and UpdatePerimeters builds all of them together. |
| `plaza` | `Plaza?`<br />read-only | Its capture point, or null. |
| `settlement` | `Settlement?`<br />read-only | The campaign settlement, or null for a fort, camp or custom battle. Not writable: the residence's buildings, outline, spawn positions and perimeters were all constructed from that settlement's plan. |
| `streetPositionCount` | `int`<br />read-only | How many street deployment slots the settlement has. Medieval II only. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `wallsBreached` | `int`<br />read/write | Non-zero once the walls are breached. Writing non-zero sets it; the engine's flag is one-way, so writing 0 is refused. |

## Methods

### building

```
BattleResidence.building(index: int) -> BuildingBattle?
```

A battle building by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `BuildingBattle?`

### fortInfo

```
BattleResidence.fortInfo() -> table?
```

The fort, as a read-only table with the same keys `Battle.fortInfo` uses.

**Returns** `table?` — null when this is not a fort.

### isValid

```
BattleResidence.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### perimeterBuilding

```
BattleResidence.perimeterBuilding(perimeter: int, index: int) -> BuildingBattle?
```

A building in one wall ring, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `perimeter` | `int` |  |
| `index` | `int` |  |

**Returns** `BuildingBattle?`

### perimeterBuildingCount

```
BattleResidence.perimeterBuildingCount(perimeter: int) -> int
```

How many buildings one wall ring has.

| Parameter | Type | Description |
| --- | --- | --- |
| `perimeter` | `int` |  |

**Returns** `int`

### streetPosition

```
BattleResidence.streetPosition(index: int) -> table?
```

A street deployment slot, 0-based, as a read-only table: x, y, perimeter, available. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `table?`
