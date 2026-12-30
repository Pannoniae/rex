---
title: "terrainFeatureHill"
description: "A hill the AI considers worth defending."
slug: modders/scripting/reference/lua/terrainfeaturehill
titleCaseHeadings: false
---

A hill the AI considers worth defending. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `area` | `float`<br />read/write | ⚠ The name is a misnomer: this is the hill's defensible LENGTH, not an enclosed area. Writable: summed from the segment lengths once and not recomputed. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `radius` | `float`<br />read/write | Its radius. Writable: the suitability score, the on-hill test and the defend-hill objective all use it live. |
| `terrainLinesStart` | `terrainLine?`<br />read/write | The first segment of the ridge line around it. Not writable: it is where the hill's segment walk starts, and the walk ends only at the hill's matching end line. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xCoord` | `float`<br />read/write | Its centre. X and Z are the ground plane, Y is the height. Writable: this is the AI's model of the hill, summarised once when the battle opens and read live afterwards, so the write holds for the battle. |
| `yCoord` | `float`<br />read/write | Its centre height. Writable: this is the AI's model of the hill, summarised once when the battle opens and read live afterwards, so the write holds for the battle. |
| `zCoord` | `float`<br />read/write | Its centre. Writable: this is the AI's model of the hill, summarised once when the battle opens and read live afterwards, so the write holds for the battle. |
