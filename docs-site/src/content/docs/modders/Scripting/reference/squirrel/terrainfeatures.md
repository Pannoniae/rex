---
title: "TerrainFeatures"
description: "The AI's read of the battlefield: the hills worth defending, the ridge lines that bound them, and the playable area's dimensions."
slug: modders/scripting/reference/squirrel/terrainfeatures
titleCaseHeadings: false
---

The AI's read of the battlefield: the hills worth defending, the ridge lines that bound them, and the playable area's dimensions. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hillCount` | `int`<br />read-only | How many hills. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `length` | `float`<br />read/write | The playable area's height. Writing it writes `Battle.mapHeight`. Setup only, and rounded to the 32m pathfinding grid. |
| `lengthHalf` | `float`<br />read/write | Half of it. Writing it sets `Battle.mapHeight` to twice the value given. Setup only, and rounded to the 32m pathfinding grid. |
| `lengthOnePercent` | `float`<br />read/write | One percent of the height. Writing it sets `Battle.mapHeight` to a hundred times the value given. Setup only, and rounded to the 32m pathfinding grid. |
| `lineCount` | `int`<br />read-only | How many ridge line segments. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `width` | `float`<br />read/write | The playable area's width. Writing it writes `Battle.mapWidth`, the number this reads. Setup only, and rounded to the 32m pathfinding grid. |
| `widthHalf` | `float`<br />read/write | Half of it. Writing it sets `Battle.mapWidth` to twice the value given. Setup only, and rounded to the 32m pathfinding grid. |
| `widthOnePercent` | `float`<br />read/write | One percent of the width - the unit the AI's distance thresholds are in. Writing it sets `Battle.mapWidth` to a hundred times the value given. Setup only, and rounded to the 32m pathfinding grid. |

## Methods

### hill

```
TerrainFeatures.hill(index: int) -> TerrainHill?
```

A hill by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `TerrainHill?`

### isValid

```
TerrainFeatures.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### line

```
TerrainFeatures.line(index: int) -> TerrainLine?
```

A ridge line segment by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `TerrainLine?`
