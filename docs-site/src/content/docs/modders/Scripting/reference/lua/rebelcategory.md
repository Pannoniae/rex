---
title: "rebelCategory"
description: "One unit-category bucket of a rebel faction - the infantry, cavalry, siege (and so on) unit types a revolt of this faction may raise."
slug: modders/scripting/reference/lua/rebelcategory
titleCaseHeadings: false
---

One unit-category bucket of a rebel faction - the infantry, cavalry, siege (and so on) unit types a revolt of this faction may raise. Addressed as (record, category), so it stays valid across save/load and reads nil if the record stops existing.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `unitCount` | `int`<br />read/write | How many unit types this bucket holds. Writable, but clamped to the 20-slot array the engine actually has, because every consumer subscripts the array with this. Writing it recomputes the record's total. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getUnit

```
rebelCategory:getUnit(index: int) -> rebelUnit?
```

One unit type from this bucket.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 to unitCount-1. |

**Returns** `rebelUnit?` — Nil when the index is past the live count.
