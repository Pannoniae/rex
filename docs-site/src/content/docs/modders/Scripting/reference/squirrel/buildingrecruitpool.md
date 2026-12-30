---
title: "BuildingRecruitPool"
description: "A recruitment line of a building level."
slug: modders/scripting/reference/squirrel/buildingrecruitpool
titleCaseHeadings: false
---

A recruitment line of a building level. The same engine node as a BuildingCapability, presented with the pooling fields named.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
BuildingRecruitPool.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
