---
title: "battleUnit"
description: "A unit's battle statistics record."
slug: modders/scripting/reference/lua/battleunit
titleCaseHeadings: false
---

A unit's battle statistics record. This is the SAME unit as `unit` seen from the battle's side, so a reference to it dies with the unit. Every field is engine bookkeeping and every write is refused. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `expGained` | `int`<br />read/write | Experience gained in this battle. |
| `expStart` | `int`<br />read/write | The unit's experience when the battle began. |
| `friendlyFireCasualties` | `int`<br />read/write | Soldiers of this unit killed by their own side. Medieval II only; reads 0 in Rome, which keeps no such counter. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasWithdrawn` | `int`<br />read/write | ⚠ The name is a misnomer: this reads the GENERAL flag, the same value as `isGeneral`. Kept for compatibility with scripts written against older versions, which are calibrated against it. For the question the name asks - did this unit rout off the field - read `hasWithdrawnActual`. |
| `hasWithdrawnActual` | `int`<br />read/write | 1 when the unit routed off the field. See `hasWithdrawn`, whose name is a misnomer for the general flag. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isGeneral` | `int`<br />read/write | 1 when this is the general's own unit. |
| `prisonersCaught` | `int`<br />read/write | Enemy soldiers this unit captured. |
| `shipDamage` | `int`<br />read/write | The unit's own ship damage level: 0 none, 1 light, 2 medium, 3 heavy, 4 sunk. |
| `shipsSunk` | `int`<br />read/write | Enemy ships this unit sank. Naval battles only. |
| `soldiersEnd` | `int`<br />read/write | Soldiers remaining, healed and rallied included. |
| `soldiersHealed` | `int`<br />read/write | Soldiers who went down and were revived by a doctor. |
| `soldiersKilled` | `int`<br />read/write | Enemy soldiers THIS unit killed. |
| `soldiersLost` | `int`<br />read/write | Soldiers this unit lost: killed plus captured plus fled. |
| `soldiersRallied` | `int`<br />read/write | Soldiers who fled and came back. |
| `soldiersRouted` | `int`<br />read/write | Soldiers who fled the battlefield. |
| `soldiersStart` | `int`<br />read/write | Soldiers the unit deployed with. |
| `takenPrisoner` | `int`<br />read/write | Soldiers of this unit taken prisoner. |
| `unit` | `unit?`<br />read/write | The unit these statistics are for. |
| `unitsRouted` | `int`<br />read/write | The same value as `soldiersRouted` - both names address the same member, and it counts SOLDIERS, not units. Kept for compatibility with scripts written against older versions. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `valuePerSoldier` | `float`<br />read/write | The unit's deployed strength divided by its deployed soldier count. |
