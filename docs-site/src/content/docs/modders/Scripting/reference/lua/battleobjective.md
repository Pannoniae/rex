---
title: "battleObjective"
description: "One AI battle objective - a task with units allocated to it."
slug: modders/scripting/reference/lua/battleobjective
titleCaseHeadings: false
---

One AI battle objective - a task with units allocated to it. Addressed by the battle-unique id the objective already carries, so it reads nil once the AI drops it. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `battleAi` | `battleAI?`<br />read/write | The AI that created this objective. Not writable: the AI that created the objective owns it and holds it in its own list. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isPlayer` | `bool`<br />read/write | Whether this is a player-set objective rather than one the AI chose. Decides which list OWNS it, so it cannot be flipped. Not writable: there is no way out of either list alive - the AI's list has no remove operation at all, and the player list's remove deletes the objective it takes. |
| `isRequired` | `bool`<br />read/write | Whether the AI must resource this objective. The one writable member on this type; read on the next planning pass. |
| `priority` | `int`<br />read/write | The objective's current priority. Most objectives recompute it from their situation, so the stored seed is not what you read. Writable, but `priority` is VIRTUAL: objectives that compute it from their situation ignore the stored seed, so for those the read will keep answering the computed value. |
| `ticks` | `int`<br />read/write | How many ticks the objective has been alive. Writable: the objective's age, which expiry is measured against. It carries on counting from wherever it is put. |
| `unitCount` | `int`<br />read/write | How many units are allocated to this objective. Writable DOWNWARDS only, through the engine's own unit-release path. Raising it is refused: a count cannot name a unit, and allocating one also claims that unit for this objective. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getType

```
battleObjective:getType() -> int
```

The objective's type - 0 invalid, 1 move to point, 2 attack battlegroup, 3 defend hill, 4 defend forest, 5 defend area, 6 defend crossing, 7 assault crossing, 8 defend line, 9 scout, 10 withdraw, 11 defend settlement, 12 support defend settlement, 13 attack settlement, 14 skirmish, 15 bombard, 16 attack model, 17 sally out, 18 ambush.

**Returns** `int`

### getUnit

```
battleObjective:getUnit(index: int) -> unit?
```

An allocated unit by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. unitCount-1. |

**Returns** `unit?` — nil when the index is out of range.
