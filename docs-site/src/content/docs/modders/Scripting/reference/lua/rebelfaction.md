---
title: "rebelFaction"
description: "One descr_rebel_factions.txt entry: a named band of rebels, its category, its spawn weight and its six buckets of unit types."
slug: modders/scripting/reference/lua/rebelfaction
titleCaseHeadings: false
---

One `descr_rebel_factions.txt` entry: a named band of rebels, its category, its spawn weight and its six buckets of unit types. Addressed by its record index, which is stable for the process and across save/load on the same data files, so it is safe in `persistent`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `category` | `int`<br />read/write | The rebel category: 0 brigands, 1 pirates, 2 peasant revolts, 3 gladiator revolt. Out-of-range writes are refused. |
| `chance` | `int`<br />read/write | The weight this entry carries in the per-region rebel-type roll. Negative values are refused - they corrupt the running total the roll divides by rather than meaning "never". |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read/write | The record's position in the rebel database. The write is refused - saves store this index and read it straight back as an array subscript, so rewriting it does not move the record, it makes every save that mentions it load a different one. |
| `name` | `string`<br />read/write | The internal name, as spelled after `rebel_type` in descr_rebel_factions.txt. Writing it renames the record AND re-keys every map region that named the old spelling - regions point at their rebel faction by name, so a bare rename would orphan them. Refused when the new name is empty or already taken. |
| `totalUnitCount` | `int`<br />read/write | How many unit types this entry declares in total. The write is refused: this is the sum of the six category counts, and a total says nothing about how to split itself between them. Set `unitCount` on the buckets you mean and the total follows. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getCategory

```
rebelFaction:getCategory(index: int) -> rebelCategory?
```

One of the six unit-category buckets. The buckets are indexed by UNIT_CATEGORY, so 0-5.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0-5. |

**Returns** `rebelCategory?` — Nil when the index is out of range.
