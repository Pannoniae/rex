---
title: "Road"
description: "A road on the strategy map."
slug: modders/scripting/reference/squirrel/road
titleCaseHeadings: false
---

A road on the strategy map. Addressed by its slot in the road manager, which only ever grows.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `coordCount` | `int`<br />read-only | Tiles the road covers. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `id` | `int`<br />read-only | The road's slot in the road manager. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isTruncated` | `bool`<br />read/write | Whether the road still has an unbuilt remainder. Writing false LAYS it, through the engine's own link-to-existing-road: the tiles get stamped, the far region's frontier gets the road and the aerial map extends it. Writing true is refused - a road can be finished but not un-built. |
| `regionEnd` | `int`<br />read-only | The region it ends in. |
| `regionStart` | `int`<br />read-only | The region the road starts in. |
| `tradeValue` | `int`<br />read/write | Trade carried by this road. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### coord

```
Road.coord(index: int) -> table?
```

A tile the road runs through, as {x, y}.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `table?`

### isValid

```
Road.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
