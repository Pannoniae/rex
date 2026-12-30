---
title: "unitAiGroupData"
description: "The battle AI's working notes on one unit."
slug: modders/scripting/reference/lua/unitaigroupdata
titleCaseHeadings: false
---

The battle AI's working notes on one unit. Lives only while the unit is under AI control and is rewritten every AI tick, so read it, do not keep it.

Two of these look like switches and are not: `inMelee` and `isAvailable` are each one half of a pair the engine keeps in step with a list. Writing either one moves the list with it, through the same call the AI makes - a bare flag write, which is what EOP does, is what leaves two objectives owning one unit. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `battleObjective` | `battleObjective?`<br />read-only | The objective that has claimed this unit, or nil when none has. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `group` | `unitGroup?`<br />read-only | The AI's own unit group. ⚠ Reads nil, and will keep reading nil: a `unitGroup` names one of an army's twenty numbered group slots, and the AI builds its groups outside the army entirely. `groupUnitCount` and `groupUnitsInMelee` answer what the group is doing; `unit.unitGroup` is the group that can be addressed. |
| `groupUnitCount` | `int`<br />read-only | How many units the AI group controls. 0 when the unit is in no AI group. |
| `groupUnitsInMelee` | `int`<br />read-only | How many of that group's units the melee manager currently has. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `inMelee` | `bool`<br />read/write | Whether the melee manager, rather than the unit's group, is giving this unit its orders. Writing it hands the unit to the melee manager or takes it back, moving it between the AI group's controlled list and its in-melee list - the same call the melee manager itself makes. |
| `isAvailable` | `bool`<br />read/write | Whether another objective may claim this unit - the other half of `battleObjective`. Writing true RELEASES the unit from the objective that holds it and writing false claims it back, both through the objective's own add / remove, so the two never disagree. Refused when no objective holds the unit, since there is then nothing to make it unavailable to. |
| `releasedFromMelee` | `bool`<br />read-only | The melee manager has just let this unit go and it is waiting for a fresh order. |
| `targetX` | `float`<br />read-only | Where the AI wants the middle of this unit's front rank. |
| `targetY` | `float`<br />read-only | The other half of `targetX`. |
| `unit` | `unit?`<br />read-only | The unit these notes are about. |
| `unitAiStatus` | `int`<br />read-only | What the AI wants the melee manager to do with this unit - attack, hold, pull back. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
