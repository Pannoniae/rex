---
title: "UnitInfoScroll"
description: "The unit info scroll, while it is open."
slug: modders/scripting/reference/squirrel/unitinfoscroll
titleCaseHeadings: false
---

The unit info scroll, while it is open. Reads null when it is not. Campaign only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `unit` | `Unit?`<br />read-only | The unit the scroll is about, or null when it is previewing a type instead. |
| `unitType` | `UnitType?`<br />read-only | The EDU record the scroll is previewing - a recruitment queue entry, a mercenary on offer, a browser preview. Null whenever `unit` answers: a unit that exists carries its own type. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
UnitInfoScroll.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
