---
title: "battleTile"
description: "One 2-metre battlefield tile."
slug: modders/scripting/reference/lua/battletile
titleCaseHeadings: false
---

One 2-metre battlefield tile. The grid is 1000 by 1000 over world coordinates -1000 .. +1000. All three members are read-only. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `height` | `float`<br />read-only | The tile's ground height in world units. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `physicalGroundType` | `int`<br />read-only | What the tile is made of: 0 short grass, 1 long grass, 2 sand, 3 rock, 4 dense forest, 5 dense scrub, 6 swamp, 7 mud, 8 mud road, 9 stone road, 10 water, 11 ice, 12 snow, 13 wood, 14 dirt. Bridge decking reads as the bridge's material, not the ground under it. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `waterHeight` | `float`<br />read-only | The water surface height over the tile, in world units. |
