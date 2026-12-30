---
title: "TerrainHill"
description: "A hill the AI considers worth defending."
slug: modders/scripting/reference/squirrel/terrainhill
titleCaseHeadings: false
---

A hill the AI considers worth defending. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `defensibleLength` | `float`<br />read/write | Its defensible length. Not an enclosed area. Writable: summed from the segment lengths once and not recomputed. |
| `firstLine` | `TerrainLine?`<br />read-only | The first segment of its ridge line. Not writable: it is where the hill's segment walk starts, and the walk ends only at the hill's matching end line. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `radius` | `float`<br />read/write | Its radius. Writable: the suitability score, the on-hill test and the defend-hill objective all use it live. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `x` | `float`<br />read/write | Its centre. Writable: this is the AI's model of the hill, summarised once when the battle opens and read live afterwards, so the write holds for the battle. |
| `y` | `float`<br />read/write | Its centre height. Writable: this is the AI's model of the hill, summarised once when the battle opens and read live afterwards, so the write holds for the battle. |
| `z` | `float`<br />read/write | Its centre. Writable: this is the AI's model of the hill, summarised once when the battle opens and read live afterwards, so the write holds for the battle. |

## Methods

### isValid

```
TerrainHill.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
