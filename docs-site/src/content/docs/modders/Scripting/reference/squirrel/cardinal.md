---
title: "Cardinal"
description: "One cardinal in the college, or one vote in the last election."
slug: modders/scripting/reference/squirrel/cardinal
titleCaseHeadings: false
---

One cardinal in the college, or one vote in the last election. Addressed by (which list, index); the lists compact when a cardinal dies, so an index held across that names a different cardinal - it can never dangle.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `character` | `Character?`<br />read-only | The cardinal's character on the map, or null once he is dead - an election result outlives its cardinals. |
| `factionId` | `int`<br />read/write | The faction the cardinal belongs to. ⚠ Must name a faction that is PRESENT in this campaign, not merely a valid id - the college looks the cardinal's faction up by this value. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isPreferati` | `bool`<br />read/write | Whether he can be voted for. The engine re-picks the preferati at the start of an election, so a write holds only until then. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `voteFactionId` | `int`<br />read/write | The faction this ONE cardinal will vote for, or the invalid-faction value when undecided. |

## Methods

### isValid

```
Cardinal.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
