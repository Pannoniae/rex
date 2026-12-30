---
title: "buildingBattle"
description: "A building inside a settlement battle - a wall segment, a tower, a gate, a plaza building."
slug: modders/scripting/reference/lua/buildingbattle
titleCaseHeadings: false
---

A building inside a settlement battle - a wall segment, a tower, a gate, a plaza building. Generation-counted like the campaign references, so one that was destroyed reads dead rather than as freed memory. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `alliance` | `int`<br />read/write | Which alliance holds it. Writable - on a gate this also swings it to match the new owner. |
| `battleBuildingStats` | `battleBuildingStats?`<br />read/write | The building's descr_walls record, as a read-only table. Carries the record's own keys AND the `towerStats` keys, plus a 0-based `getTowerStats(i)` for the other firing levels. `controlAreaRadius` is the SQUARE of the radius, as the engine stores it. Every firing key reads 0 in Rome, which has no tower statistics at all. |
| `battleResidence` | `battleResidence?`<br />read/write | The settlement or fort it belongs to. Not writable: it says which residence's list the building is in, and the residence holds the pointer back. |
| `breached` | `bool`<br />read/write | Whether this wall has been breached. Writable - it sets the flag only; the hole in the wall comes from damage. Medieval II only. |
| `controllingUnit` | `unit?`<br />read/write | The unit manning this tower, or nil. Medieval II only - Rome has no tower manning. Not writable: manning a tower moves the unit's soldiers onto its firing slots and arms it from their stats. |
| `currentHealth` | `int`<br />read/write | Its remaining health. Damage goes through the engine's damage calls, which also run the collapse test; a bare write is refused. Writable DOWNWARDS only, through the engine's own damage path, so each damage-level transition runs. Battle buildings do not repair, so raising it is refused. |
| `dockable` | `bool`<br />read/write | Whether a siege tower or ladder can dock against it. Derived from the model's docking points. Medieval II only. Writable on Medieval II. It only says whether engines may TRY - the per-engine docking check still has the final say. |
| `faction` | `factionStruct?`<br />read/write | The owning faction. Writable. |
| `factionId` | `int`<br />read/write | The faction that owns it. Writable. |
| `fireDamage` | `float`<br />read/write | Accumulated fire damage. Writable: the fraction of a hit point the fire still owes, which the next burn step accumulates on. |
| `fireLevel` | `float`<br />read/write | How far the fire has taken hold. Writable: how fiercely it burns, 0..1, and the damage each step does is proportional to it. It does not set the building alight - `isBurning` does. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read/write | Its own index in its residence's building list - the index `battleResidence:getBuilding(i)` takes. Not writable: it is where the building was FOUND in its residence's list, not a stored field. |
| `isBurning` | `bool`<br />read/write | Whether it is on fire. Derived from the fire level each tick. Writable both ways: true ignites at full intensity, false runs the engine's own extinguish. Refused, with a reason, when the building type is not flammable. NOTE: the two ports differ on what `true` costs the building. Medieval II's ignite() takes the intensity, so it really is fully ablaze and about thirty seconds from destruction; Rome's discards it and the building starts smouldering from zero, building up at its flammability's own rate. |
| `perimeter` | `int`<br />read/write | Which wall ring it belongs to, or -1. Medieval II only. Not writable: it reports which perimeter's list the building is IN, and the index alone would disagree with that list and its counts. |
| `posX` | `float`<br />read/write | Its position. X and Z are the ground plane, Y is the height. Not writable: a battle building's position is baked into its collision hull, docking points and traversable-network node when it is built. |
| `posY` | `float`<br />read/write | Its height. Not writable: a battle building's position is baked into its collision hull, docking points and traversable-network node when it is built. |
| `posZ` | `float`<br />read/write | Its position; see `posX`. Not writable: a battle building's position is baked into its collision hull, docking points and traversable-network node when it is built. |
| `startHealth` | `int`<br />read/write | Its full health, from descr_walls. Writable: this building's own maximum, not the shared description's. It may not be set below the current health, which would wrap the damage percentage. |
| `type` | `int`<br />read/write | What kind of building: 0 ambient, 1 major, 2 wall, 3 tower, 4 gate, 5 gatehouse (Medieval II only). It is the concrete class, not a field. Not writable: the type is the building's concrete class, returned by a virtual. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
