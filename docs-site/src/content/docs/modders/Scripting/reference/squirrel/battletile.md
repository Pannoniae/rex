---
title: "BattleTile"
description: "One 2-metre battlefield tile."
slug: modders/scripting/reference/squirrel/battletile
titleCaseHeadings: false
---

One 2-metre battlefield tile. The grid is 1000 by 1000 over world coordinates -1000 .. +1000. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `groundType` | `int`<br />read-only | 0 short grass, 1 long grass, 2 sand, 3 rock, 4 dense forest, 5 dense scrub, 6 swamp, 7 mud, 8 mud road, 9 stone road, 10 water, 11 ice, 12 snow, 13 wood, 14 dirt. Bridge decking reads as the bridge's material. |
| `height` | `float`<br />read-only | Its ground height in world units. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `waterHeight` | `float`<br />read-only | The water surface height over it. |

## Methods

### isValid

```
BattleTile.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
