---
title: "traitLevel"
description: "One level of one trait definition: its threshold, its localised strings and its attribute effects."
slug: modders/scripting/reference/lua/traitlevel
titleCaseHeadings: false
---

One level of one trait definition: its threshold, its localised strings and its attribute effects.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `description` | `string`<br />read/write | The level's displayed description. Writable, same mechanism. NOT SAVED. |
| `effectsCount` | `int`<br />read-only | How many attribute effects this level carries. |
| `effectsDescription` | `string`<br />read/write | The level's displayed effects text. Writable, same mechanism. NOT SAVED. |
| `epithetDescription` | `string`<br />read/write | The epithet this level grants, if any. Writable, same mechanism. NOT SAVED. |
| `gainDescription` | `string`<br />read/write | The message shown when the level is gained. Writable, same mechanism. NOT SAVED. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `level` | `int`<br />read-only | The level number. |
| `loseDescription` | `string`<br />read/write | The message shown when the level is lost. Writable, same mechanism. NOT SAVED. |
| `name` | `string`<br />read/write | The level's displayed name. WRITABLE: the string belongs to the localisation table, so the replacement is owned by Data::VnvRegistry and freed when the trait database reloads. NOT SAVED. |
| `threshold` | `int`<br />read/write | How many trait points reach this level. The thresholds have to stay ascending - the engine scans them backwards - so a negative value is refused and an out-of-order one is your problem. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getTraitEffect

```
traitLevel:getTraitEffect(index: int) -> table?
```

One of this level's attribute effects, as a read-only table with two keys, `id` and `value`.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. effectsCount-1. |

**Returns** `table?` — nil when out of range.
