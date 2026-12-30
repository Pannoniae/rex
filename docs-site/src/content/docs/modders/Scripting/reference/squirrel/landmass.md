---
title: "LandMass"
description: "A continent or island: the regions reachable from each other by land."
slug: modders/scripting/reference/squirrel/landmass
titleCaseHeadings: false
---

A continent or island: the regions reachable from each other by land.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The land mass index. |
| `regionCount` | `int`<br />read-only | Regions on this land mass. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
LandMass.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### regionId

```
LandMass.regionId(index: int) -> int
```

A region id by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `int` — -1 out of range.
