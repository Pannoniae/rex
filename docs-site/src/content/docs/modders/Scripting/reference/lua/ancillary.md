---
title: "ancillary"
description: "One export_descr_ancillaries.txt record."
slug: modders/scripting/reference/lua/ancillary
titleCaseHeadings: false
---

One export_descr_ancillaries.txt record. This is the DATABASE entry, not a per-character copy: every character holding this ancillary shares it, so a write here changes it for all of them.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `description` | `string`<br />read/write | The displayed description. Writable, same mechanism as `localizedName`. NOT SAVED. |
| `effectsDescription` | `string`<br />read/write | The displayed effects text. Writable, same mechanism. NOT SAVED. |
| `effectsNum` | `int`<br />read/write | How many attribute effects this ancillary carries. Read-only, and genuinely so: acquiring an ancillary ADDS every entry of this list to the holder and removing it SUBTRACTS the entries present at that moment, so changing the length between the two leaves every current holder permanently mis-scored. The list is data - edit export_descr_ancillaries. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `imagePath` | `string`<br />read/write | The UI image path. |
| `index` | `int`<br />read/write | The record's position in the ancillary database. Read-only, and one of the handful of refusals that is a genuine SAVE KEY: this exact int is what a save stores for every ancillary any character holds, and the load resolves it back through the database by position. Changing it would make every later save name a different ancillary on reload. Rename with `name`. |
| `isUnique` | `bool`<br />read/write | Whether only one of these may exist in the game at a time. |
| `localizedName` | `string`<br />read/write | The displayed name. WRITABLE: the string the record points at is owned by the localisation table, so a write stores the replacement in Data::VnvRegistry and re-points the record at it - the registry frees it when the database reloads, so this neither leaks nor dangles. Nothing caches the text; an already-open scroll shows it after its next rebuild. NOT SAVED - re-apply after a load. |
| `name` | `string`<br />read/write | The internal name. Writing it renames the record in place - every data file and trigger that names the old one stops resolving, so it is logged loudly. |
| `transferable` | `bool`<br />read/write | Whether it can be handed to another character. Medieval II only; Rome's ancillary records have no such flag. |
| `type` | `string`<br />read/write | The ancillary type ("ancillary", "holy_relic", "title", ...). Medieval II only. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getEffect

```
ancillary:getEffect(index: int) -> table?
```

One of the ancillary's attribute effects, as a read-only table with two keys, `id` and `value`. `id` is an attribute index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. effectsNum-1. |

**Returns** `table?` — nil when out of range.

### isCultureExcluded

```
ancillary:isCultureExcluded(cultureId: int) -> bool
```

Whether a culture is barred from receiving this ancillary.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureId` | `int` |  |

**Returns** `bool`
