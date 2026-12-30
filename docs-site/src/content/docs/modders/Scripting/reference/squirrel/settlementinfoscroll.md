---
title: "SettlementInfoScroll"
description: "The settlement info scroll, while it is open."
slug: modders/scripting/reference/squirrel/settlementinfoscroll
titleCaseHeadings: false
---

The settlement info scroll, while it is open. Reads null when it is not. Campaign only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `character` | `Character?`<br />read-only | The character the scroll's governor panel shows: the one it was opened for, else the settlement's governor; null when neither. Right-clicking one's own general inside one's own settlement opens this scroll, not the character scroll, so this is how to tell which character it is about. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `settlement` | `Settlement?`<br />read-only | The settlement the open scroll is showing. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
SettlementInfoScroll.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
