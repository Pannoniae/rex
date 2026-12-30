---
title: "CollegeOfCardinals"
description: "The College of Cardinals."
slug: modders/scripting/reference/squirrel/collegeofcardinals
titleCaseHeadings: false
---

The College of Cardinals. Medieval II only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `cardinalCount` | `int`<br />read-only | How many cardinals are in the college. |
| `electionResultCount` | `int`<br />read-only | How many cardinals voted in the last election. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `inElection` | `bool`<br />read/write | Whether a papal election is under way. Writing true TRIGGERS one, which also builds the preferati list and the vote table. |
| `maxCardinals` | `int`<br />read/write | How many cardinals the college may hold. Promotions are re-evaluated against it each round, so raising it fills up over the following turns. |
| `maxPreferati` | `int`<br />read/write | How many cardinals may be papal candidates. |
| `pope` | `CharacterRecord?`<br />read-only | The seated pope's record. |
| `popeIsOld` | `bool`<br />read/write | ⚠ VESTIGIAL. The name says "is the pope old or dead", but the engine only ever writes it false and nothing reads it - the ageing pass it implies was never written. Kept because EOP exposes it. Writable, and it reads back what you wrote until the next election. |
| `popePreviousFactionId` | `int`<br />read/write | The faction the current pope came from. Writable, but ⚠ only with the id of a faction that is PRESENT: the papal scroll dereferences it without checking. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### cardinal

```
CollegeOfCardinals.cardinal(index: int) -> Cardinal?
```

A cardinal by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. cardinalCount-1. |

**Returns** `Cardinal?` — null when out of range.

### electionResult

```
CollegeOfCardinals.electionResult(index: int) -> Cardinal?
```

One vote from the last election, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. electionResultCount-1. |

**Returns** `Cardinal?` — null when out of range.

### isValid

```
CollegeOfCardinals.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
