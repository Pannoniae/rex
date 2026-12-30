---
title: "BuildingInfoScroll"
description: "The building info scroll, while it is open."
slug: modders/scripting/reference/squirrel/buildinginfoscroll
titleCaseHeadings: false
---

The building info scroll, while it is open. Reads null when it is not. Campaign only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `building` | `Building?`<br />read-only | The building the scroll is about, when it is one that already stands. |
| `buildingType` | `BuildingType?`<br />read-only | The EDB record the scroll is previewing. Null whenever `building` answers. Answers for a construction-queue entry, a tech-tree entry, and the browser's per-LEVEL preview - the last one names the whole chain, since a single level is not separately addressable. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `settlement` | `Settlement?`<br />read-only | The settlement the scroll is about - the one that owns the building, or the one whose construction options are being browsed. Answers in both cases. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
BuildingInfoScroll.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
