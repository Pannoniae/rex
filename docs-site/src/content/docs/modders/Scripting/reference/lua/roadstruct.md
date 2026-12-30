---
title: "roadStruct"
description: "A road on the strategy map - either a region's internal road or one crossing a frontier."
slug: modders/scripting/reference/lua/roadstruct
titleCaseHeadings: false
---

A road on the strategy map - either a region's internal road or one crossing a frontier. Addressed by its slot in the road manager, which only ever grows.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `coordsNum` | `int`<br />read/write | How many tiles the built road covers. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `id` | `int`<br />read/write | The road's slot in the road manager. Write refused. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `onlyHalf` | `bool`<br />read/write | Whether the road is truncated - it still has an unbuilt remainder. Writing `false` LAYS that remainder, through the engine's own ROAD_MANAGER::link_to_existing_road: the tiles get stamped, the far region's frontier gets the road and the aerial map extends it. Writing `true` is refused - a road can be finished but not un-built. |
| `regionIdEnd` | `int`<br />read/write | The region the road ends in. Write refused. |
| `regionIdStart` | `int`<br />read/write | The region the road starts in. Set at construction; write refused. |
| `tradeValue` | `int`<br />read/write | Trade carried by this road. The engine only accumulates, so a write is a clear followed by an add. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getCoord

```
roadStruct:getCoord(index: int) -> coordPair?
```

A tile the road runs through, by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. coordsNum-1. |

**Returns** `coordPair?` — nil when out of range.
