---
title: "Ancillary"
description: "One export_descr_ancillaries.txt record."
slug: modders/scripting/reference/squirrel/ancillary
titleCaseHeadings: false
---

One export_descr_ancillaries.txt record. This is the database entry, not a per-character copy: every holder shares it, so a write here changes it for all of them.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `description` | `string`<br />read/write | The displayed description. |
| `displayName` | `string`<br />read/write | The displayed name. |
| `effectCount` | `int`<br />read-only | How many attribute effects it carries. Read-only: acquiring an ancillary ADDS every entry of this list to the holder and removing it SUBTRACTS the entries present at that moment, so changing the length between the two leaves every current holder permanently mis-scored. Edit export_descr_ancillaries. |
| `effectsDescription` | `string`<br />read/write | The displayed effects text. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `imagePath` | `string`<br />read/write | The UI image path. |
| `index` | `int`<br />read-only | The record's position in the ancillary database. Read-only, and a genuine SAVE KEY: this exact int is what a save stores for every ancillary any character holds, and the load resolves it back by position. Rename with `name`. |
| `isTransferable` | `bool`<br />read/write | Whether it can be handed to another character. Medieval II only. |
| `isUnique` | `bool`<br />read/write | Whether only one of these may exist in the game at a time. |
| `name` | `string`<br />read/write | The internal name. Renaming it in place breaks every data file and trigger that names the old one; logged loudly. |
| `type` | `string`<br />read/write | The ancillary type ("ancillary", "holy_relic", "title", ...). Medieval II only. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### getEffect

```
Ancillary.getEffect(index: int) -> table?
```

One of the ancillary's attribute effects, as a read-only table with `id` and `value`. `id` is an attribute index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. effectCount-1. |

**Returns** `table?` — null when out of range.

### isCultureExcluded

```
Ancillary.isCultureExcluded(cultureId: int) -> bool
```

Whether a culture is barred from receiving it.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureId` | `int` |  |

**Returns** `bool`

### isValid

```
Ancillary.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
