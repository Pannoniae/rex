---
title: "DeploymentArea"
description: "A polygon a side's units may be placed in."
slug: modders/scripting/reference/squirrel/deploymentarea
titleCaseHeadings: false
---

A polygon a side's units may be placed in. Entirely engine-built, so entirely read-only. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `centreX` | `float`<br />read/write | Its centre. Writable: translates the whole outline and re-finalises it. It moves this ARMY's seed area - an alliance-wide shared zone does not follow. |
| `centreY` | `float`<br />read/write | Its centre. Writable: translates the whole outline and re-finalises it. It moves this ARMY's seed area - an alliance-wide shared zone does not follow. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `height` | `int`<br />read/write | Its height in world units. Writable: scales the whole outline about its centre and re-finalises it, so the corners, segments and bounding box all follow. It moves this ARMY's seed area - an alliance-wide shared zone does not follow. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `pointCount` | `int`<br />read-only | How many points make up the outline. Not writable: it is the number of CORNERS, and a count cannot say where one goes. Use `centreX` / `centreY` to move the area and `width` / `height` to resize it. |
| `spanCount` | `int`<br />read-only | How many regions are cut OUT of this area - places inside its outline where units may not go. Almost always 0; a besieger's shared zone is a RING around the settlement, and the span is what makes it a ring rather than a disc. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `width` | `int`<br />read/write | Its width in world units. Writable: scales the whole outline about its centre and re-finalises it, so the corners, segments and bounding box all follow. It moves this ARMY's seed area - an alliance-wide shared zone does not follow. |

## Methods

### isValid

```
DeploymentArea.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### point

```
DeploymentArea.point(index: int) -> table?
```

One outline point, 0-based, as a read-only table with x and y.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. pointCount-1. |

**Returns** `table?` — null when out of range.

### spanPoint

```
DeploymentArea.spanPoint(span: int, index: int) -> table?
```

One cut-out's corner, as a read-only table with x and y - same shape as `point`. Stroke the outline first, then each span, to draw the area.

| Parameter | Type | Description |
| --- | --- | --- |
| `span` | `int` | 0 .. spanCount-1. |
| `index` | `int` | 0 .. spanPointCount(span)-1. |

**Returns** `table?` — null when out of range.

### spanPointCount

```
DeploymentArea.spanPointCount(span: int) -> int
```

How many corners one cut-out has.

| Parameter | Type | Description |
| --- | --- | --- |
| `span` | `int` | 0 .. spanCount-1. |

**Returns** `int` — 0 when out of range.
