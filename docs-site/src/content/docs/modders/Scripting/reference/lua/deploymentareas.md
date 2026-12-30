---
title: "deploymentAreaS"
description: "A polygon a side's units may be placed in."
slug: modders/scripting/reference/lua/deploymentareas
titleCaseHeadings: false
---

A polygon a side's units may be placed in. Every member is engine-built: the outline, the bounding box and the width and height are all derived from the point list when the area is closed. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `centreX` | `float`<br />read/write | The area's centre. Writable: translates the whole outline and re-finalises it. It moves this ARMY's seed area - an alliance-wide shared zone does not follow. |
| `centreY` | `float`<br />read/write | The area's centre. Writable: translates the whole outline and re-finalises it. It moves this ARMY's seed area - an alliance-wide shared zone does not follow. |
| `coordsNum` | `int`<br />read/write | How many points make up the outline. Not writable: it is the number of CORNERS, and a count cannot say where one goes. Use `centreX` / `centreY` to move the area and `width` / `height` to resize it. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `height` | `int`<br />read/write | The area's height in world units. Writable: scales the whole outline about its centre and re-finalises it, so the corners, segments and bounding box all follow. It moves this ARMY's seed area - an alliance-wide shared zone does not follow. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `width` | `int`<br />read/write | The area's width in world units. Writable: scales the whole outline about its centre and re-finalises it, so the corners, segments and bounding box all follow. It moves this ARMY's seed area - an alliance-wide shared zone does not follow. |

## Methods

### getCoordPair

```
deploymentAreaS:getCoordPair(index: int) -> battlePos?
```

One outline point, 0-based, as a read-only table with two keys.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. coordsNum-1. |

**Returns** `battlePos?` — nil when the index is out of range.
