---
title: "terrainFeatures"
description: "The AI's read of the battlefield: the hills worth defending and the ridge lines that bound them, plus the playable area's dimensions."
slug: modders/scripting/reference/lua/terrainfeatures
titleCaseHeadings: false
---

The AI's read of the battlefield: the hills worth defending and the ridge lines that bound them, plus the playable area's dimensions. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hillCount` | `int`<br />read-only | How many hills the analyser found. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `length` | `float`<br />read/write | The playable area's height, despite the name. Writable - it writes `battleStruct.mapHeight`. Setup only, and rounded to the 32m pathfinding grid, so a read straight after a write can come back rounded. |
| `lengthHalf` | `float`<br />read/write | Half of it. Writable - it writes `battleStruct.mapHeight` to twice the value given. Setup only, and rounded to the 32m pathfinding grid, so a read straight after a write can come back rounded. |
| `lengthOnePercent` | `float`<br />read/write | One percent of the height. Writable - it writes `battleStruct.mapHeight` to a hundred times the value given. Setup only, and rounded to the 32m pathfinding grid, so a read straight after a write can come back rounded. |
| `terrainLineCount` | `int`<br />read-only | How many ridge line segments the analyser found. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `width` | `float`<br />read/write | The playable area's width. Writable - it writes `battleStruct.mapWidth`, which is the number this reads. Setup only, and rounded to the 32m pathfinding grid, so a read straight after a write can come back rounded. |
| `widthHalf` | `float`<br />read/write | Half the playable area's width. Writable - it writes `battleStruct.mapWidth` to twice the value given. Setup only, and rounded to the 32m pathfinding grid, so a read straight after a write can come back rounded. |
| `widthOnePercent` | `float`<br />read/write | One percent of the width, which is what the AI's distance thresholds are expressed in. Writable - it writes `battleStruct.mapWidth` to a hundred times the value given. Setup only, and rounded to the 32m pathfinding grid, so a read straight after a write can come back rounded. |

## Methods

### getHill

```
terrainFeatures:getHill(index: int) -> terrainFeatureHill?
```

A hill by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. hillCount-1. |

**Returns** `terrainFeatureHill?` — nil when the index is out of range.

### getLine

```
terrainFeatures:getLine(index: int) -> terrainLine?
```

A ridge line segment by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. terrainLineCount-1. |

**Returns** `terrainLine?` — nil when the index is out of range.
