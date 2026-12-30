---
title: "siegeEngineStruct"
description: "One siege engine: a ram, a ladder, a tower, an artillery piece."
slug: modders/scripting/reference/lua/siegeenginestruct
titleCaseHeadings: false
---

One siege engine: a ram, a ladder, a tower, an artillery piece. Addressed by the battle-unique id the engine already carries, which is also what the network uses, so it survives the engine list being compacted. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `angle` | `float`<br />read/write | Its facing in radians. Writable: goes through the engine's own placement, so the collision hull and the wheel chassis turn with it. |
| `currentUnit` | `unit?`<br />read/write | The unit crewing it, or nil. Writable: performs the whole crew handover - detaches from the old unit, attaches to the new one and rebuilds its siege formation. A null reference detaches. Infantry only. |
| `engineID` | `int`<br />read/write | Its battle-unique id, which is also this reference's key. Not writable: the id is how the engine list, the network and script references find this engine. |
| `fireLevel` | `float`<br />read/write | How far the fire has taken hold. Writable: how much fire the engine has taken, which the next ignite accumulates on. It does not light the engine - `isBurning` does. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `health` | `int`<br />read/write | Its remaining health. Writable; writing zero does NOT run the death notification. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isBurning` | `bool`<br />read/write | Whether it is on fire. Writing true ignites it at full intensity; writing false is refused, because ignition only goes one way. |
| `lastUnit` | `unit?`<br />read/write | The unit that crewed it before, or nil. Writable: this is the kill / breach ATTRIBUTION, and setting it does not move the crew. A null reference clears it. Infantry only. |
| `mass` | `float`<br />read/write | Its physical mass. The reciprocal is cached alongside it, so the write is refused. Writable, and must be positive: the reciprocal the collision solver multiplies by is kept in step. |
| `stats` | `engineRecord?`<br />read/write | The engine's descr_engines record - what class of engine it is, its size and mass, how much punishment it takes, and the attack it makes with its own body. Shared by every engine of the type, so the write is refused. Nil only while an engine is still being built. ⚠ An artillery piece's SHOT does not come from here: the crewing unit's record carries it. This is the ram's impact and the sap's dig. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xCoord` | `float`<br />read/write | Its position. X and Z are the ground plane, Y is the height. Writable: goes through the engine's own placement, so the grid proxies, the adjusted rotation and the wheel chassis all move with it. Off-grid is refused. |
| `yCoord` | `float`<br />read/write | Its height. Writable: goes through the engine's own placement, so the grid proxies, the adjusted rotation and the wheel chassis all move with it. Off-grid is refused. |
| `zCoord` | `float`<br />read/write | Its position; see `xCoord`. Not writable: this axis is the HEIGHT, and every placement overwrites it with the map height under the engine. Move it with `xCoord` and `yCoord`. |

## Methods

### getType

```
siegeEngineStruct:getType() -> int
```

The engine's class from its descr_engines record - the fine-grained SIEGE_ENGINE_CLASS, not the four-value type the crewing unit carries.

**Returns** `int` — -1 when the engine has no record.
