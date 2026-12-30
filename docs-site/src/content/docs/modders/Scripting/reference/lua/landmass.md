---
title: "landMass"
description: "A collection of regions reachable from each other by land: a continent or an island."
slug: modders/scripting/reference/lua/landmass
titleCaseHeadings: false
---

A collection of regions reachable from each other by land: a continent or an island.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read/write | The land mass's own index. Derived at map build; write refused. |
| `regionsNum` | `int`<br />read/write | How many regions are on this land mass. The write is refused: this is the length of the region list, and membership is also stored on each region - the coastline sweep writes both. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getRegionID

```
landMass:getRegionID(index: int) -> int
```

A region id on this land mass by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. regionsNum-1. |

**Returns** `int` — -1 when out of range.
