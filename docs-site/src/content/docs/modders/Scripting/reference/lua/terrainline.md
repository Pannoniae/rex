---
title: "terrainLine"
description: "One segment of a ridge line."
slug: modders/scripting/reference/lua/terrainline
titleCaseHeadings: false
---

One segment of a ridge line. Built once when the battle map opens and never moved, so every member is read-only. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `endX` | `float`<br />read/write | The segment's end. Writable: re-derives the segment's outward normal and facing from the new pair and the slope under it. The line network is built once, so the write holds for the battle. |
| `endY` | `float`<br />read/write | The segment's end height. Writable: re-derives the segment's outward normal and facing from the new pair and the slope under it. The line network is built once, so the write holds for the battle. |
| `endZ` | `float`<br />read/write | The segment's end. Writable, but NOTE: this axis is the HEIGHT: a later write to `endX` / `endY` re-reads it from the ground. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `nextSegment` | `terrainLine?`<br />read/write | The segment joined to this one's end, or nil. Not writable: the segment links are a chain whose walks stop only at the hill's own end line, so a rewired link is an infinite loop or a null dereference. |
| `previousSegment` | `terrainLine?`<br />read/write | The segment joined to this one's start, or nil. Not writable: the segment links are a chain whose walks stop only at the hill's own end line, so a rewired link is an infinite loop or a null dereference. |
| `startX` | `float`<br />read/write | The segment's start. X and Z are the ground plane, Y is the height. Writable: re-derives the segment's outward normal and facing from the new pair and the slope under it. The line network is built once, so the write holds for the battle. |
| `startY` | `float`<br />read/write | The segment's start height. Writable: re-derives the segment's outward normal and facing from the new pair and the slope under it. The line network is built once, so the write holds for the battle. |
| `startZ` | `float`<br />read/write | The segment's start. Writable, but NOTE: this axis is the HEIGHT: a later write to `startX` / `startY` re-reads it from the ground. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
