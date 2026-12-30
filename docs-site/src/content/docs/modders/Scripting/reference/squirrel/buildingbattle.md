---
title: "BuildingBattle"
description: "A building inside a settlement battle - a wall segment, a tower, a gate, a plaza building."
slug: modders/scripting/reference/squirrel/buildingbattle
titleCaseHeadings: false
---

A building inside a settlement battle - a wall segment, a tower, a gate, a plaza building. Generation-counted, so one that was destroyed reads dead rather than as freed memory. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `alliance` | `int`<br />read/write | Which side holds it. Writing a gate also swings it to match the new owner. |
| `breached` | `bool`<br />read/write | Whether this wall has been breached. Writing sets the flag only; the hole comes from damage. Medieval II only. |
| `controllingUnit` | `Unit?`<br />read-only | The unit manning this tower, or null. Medieval II only. Not writable: manning a tower moves the unit's soldiers onto its firing slots and arms it from their stats. |
| `displayName` | `string`<br />read-only | Its localised name - a gate answers with its gate name. |
| `dockable` | `bool`<br />read/write | Whether a siege tower or ladder can dock against it. Medieval II only. Writable on Medieval II. It only says whether engines may TRY - the per-engine docking check still has the final say. |
| `faction` | `Faction?`<br />read/write | The owning faction. |
| `factionId` | `int`<br />read/write | The owning faction's id. |
| `fireDamage` | `float`<br />read/write | Accumulated fire damage. Writable: the fraction of a hit point the fire still owes, which the next burn step accumulates on. |
| `fireLevel` | `float`<br />read/write | How far the fire has taken hold. Writable: how fiercely it burns, 0..1, and the damage each step does is proportional to it. It does not set the building alight - `isBurning` does. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `health` | `int`<br />read/write | Its remaining health. Writable DOWNWARDS only, through the engine's own damage path, so each damage-level transition runs. Battle buildings do not repair, so raising it is refused. |
| `index` | `int`<br />read-only | Its index in its residence's building list. Not writable: it is where the building was FOUND in its residence's list, not a stored field. |
| `isBurning` | `bool`<br />read/write | Whether it is on fire. Writable both ways: true ignites at full intensity, false runs the engine's own extinguish. Refused, with a reason, when the building type is not flammable. NOTE: the ports differ on what true costs the building. Medieval II's ignite() takes the intensity, so it really is fully ablaze and about thirty seconds from destruction; Rome's discards it and the building starts smouldering from zero, building up at its flammability's own rate. |
| `maxHealth` | `int`<br />read/write | Its full health. Writable: this building's own maximum, not the shared description's. It may not be set below the current health, which would wrap the damage percentage. |
| `perimeter` | `int`<br />read-only | Which wall ring it is on, or -1. Medieval II only. Not writable: it reports which perimeter's list the building is IN, and the index alone would disagree with that list and its counts. |
| `posX` | `float`<br />read-only | Its position. x and z are the ground plane, y is the height. Not writable: a battle building's position is baked into its collision hull, docking points and traversable-network node when it is built. |
| `posY` | `float`<br />read-only | Its height. Not writable: a battle building's position is baked into its collision hull, docking points and traversable-network node when it is built. |
| `posZ` | `float`<br />read-only | Its position. Not writable: a battle building's position is baked into its collision hull, docking points and traversable-network node when it is built. |
| `residence` | `BattleResidence?`<br />read-only | The settlement or fort it belongs to. Not writable: it says which residence's list the building is in, and the residence holds the pointer back. |
| `type` | `int`<br />read-only | 0 ambient, 1 major, 2 wall, 3 tower, 4 gate, 5 gatehouse (Medieval II only). Not writable: the type is the building's concrete class, returned by a virtual. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
BuildingBattle.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### stats

```
BuildingBattle.stats() -> table?
```

Its descr_walls record, as a read-only table: name, flammability, impactDamage, fullHealth, controlAreaRadiusSquared, needsManning, healthExcluded, isSelectable, towerStatsCount. The radius is SQUARED, as the engine stores it.

**Returns** `table?`

### towerStats

```
BuildingBattle.towerStats(index: int) -> table?
```

One firing level of a tower or gatehouse, 0-based, as a read-only table: fireAngle (a cosine, not degrees), slotYawMin/Max, slotPitchMin/Max, reloadMs, reloadMsFlaming, and `attack` - the weapon block it shoots with (isMissile, isFire, isArmourPiercing, attack, charge, ammo, range, damageType, projectile, ...). Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. stats().towerStatsCount-1. |

**Returns** `table?`
