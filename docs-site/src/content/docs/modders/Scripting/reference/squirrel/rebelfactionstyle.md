---
title: "RebelFactionStyle"
description: "A rebel faction's look - banner colour, banner symbol, general models."
slug: modders/scripting/reference/squirrel/rebelfactionstyle
titleCaseHeadings: false
---

A rebel faction's look - banner colour, banner symbol, general models. Parallel to the record and addressed by the same index.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
RebelFactionStyle.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
