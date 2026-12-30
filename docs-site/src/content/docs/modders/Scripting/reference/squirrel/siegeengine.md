---
title: "SiegeEngine"
description: "One siege engine."
slug: modders/scripting/reference/squirrel/siegeengine
titleCaseHeadings: false
---

One siege engine. Addressed by the battle-unique id it already carries, so it survives the engine list being compacted. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `angle` | `float`<br />read/write | Its facing in radians. Writable: goes through the engine's own placement, so the collision hull and the wheel chassis turn with it. |
| `crew` | `Unit?`<br />read/write | The unit crewing it, or null. Writable: performs the whole crew handover - detaches from the old unit, attaches to the new one and rebuilds its siege formation. A null reference detaches. Infantry only. |
| `fireLevel` | `float`<br />read/write | How far the fire has taken hold. Writable: how much fire the engine has taken, which the next ignite accumulates on. It does not light the engine - `isBurning` does. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `health` | `int`<br />read/write | Its remaining health. Writing zero does NOT run the death notification. |
| `id` | `int`<br />read-only | Its battle-unique id. Not writable: the id is how the engine list, the network and script references find this engine. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isBurning` | `bool`<br />read/write | Whether it is on fire. Writing true ignites it; writing false is refused, because ignition only goes one way. |
| `mass` | `float`<br />read/write | Its physical mass. Writable, and must be positive: the reciprocal the collision solver multiplies by is kept in step. |
| `previousCrew` | `Unit?`<br />read/write | The unit that crewed it before, or null. Writable: this is the kill / breach ATTRIBUTION, and setting it does not move the crew. A null reference clears it. Infantry only. |
| `record` | `EngineRecord?`<br />read-only | The descr_engines row this engine was built from. Null only while one is still being built. |
| `type` | `int`<br />read-only | Its class from descr_engines - the fine-grained one, not the four-value type the crewing unit carries. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `x` | `float`<br />read/write | Its position. x and z are the ground plane, y is the height. Writable: goes through the engine's own placement, so the grid proxies, the adjusted rotation and the wheel chassis all move with it. Off-grid is refused. |
| `y` | `float`<br />read/write | Its height. Writable: goes through the engine's own placement, so the grid proxies, the adjusted rotation and the wheel chassis all move with it. Off-grid is refused. |
| `z` | `float`<br />read-only | Its position. Not writable: this axis is the HEIGHT, and every placement overwrites it with the map height under the engine. Move it with `xCoord` and `yCoord`. |

## Methods

### infoText

```
SiegeEngine.infoText() -> table
```

What the native unit-info box says about this engine: { name, damagePercent, isArtillery }. The name is the engine's own engine_class -> string mapping, so script does not carry a copy of it. Artillery shows only the damage line.

**Returns** `table` — { name, damagePercent, isArtillery }.

### isValid

```
SiegeEngine.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
