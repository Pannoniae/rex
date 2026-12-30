---
title: "collegeOfCardinals"
description: "The College of Cardinals."
slug: modders/scripting/reference/lua/collegeofcardinals
titleCaseHeadings: false
---

The College of Cardinals. Nil until a campaign with a papal faction has opened, and always nil in Rome.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `cardinalNum` | `int`<br />read/write | How many cardinals are in the college. The write is refused - it is a list length, and a cardinal is a promoted PRIEST on the map. `maxCardinals` is the knob that moves this number: raise it and the college fills up over the following turns. |
| `electionResultsCount` | `int`<br />read/write | How many cardinals voted in the last election. The write is refused - it is the length of a RECORD of a conclave that already happened, rebuilt by the next one. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `inElection` | `bool`<br />read/write | Whether a papal election is under way. Writing true TRIGGERS one, which also builds the preferati list and the vote table. Writing false is refused: while it is set there is a conclave OPEN - a preferati list, a vote table and a scroll in the player's message stack - and electing a pope is the only thing that clears all of it. Let it run, and steer it with `cardinal.voteFactionID`. |
| `maxCardinals` | `int`<br />read/write | How many cardinals the college may hold. A real setting; promotions are re-evaluated against it each round, so raising it fills up over the following turns rather than at once. |
| `maxPreferati` | `int`<br />read/write | How many cardinals may be papal candidates. |
| `pope` | `characterRecord?`<br />read/write | The seated pope's record. The write is refused - being pope is spread across the papal faction's leader slot, the character's title and record, his removal from the cardinal list and the election state, and this field is only the witness. Crown one through an election: set `inElection`, then steer it with `cardinal.voteFactionID`. |
| `popeIsOld` | `bool`<br />read/write | ⚠ VESTIGIAL. The name says "is the pope old or dead", but the engine only ever writes it FALSE and nothing anywhere reads it - the ageing pass it implies was never written. It is kept because EOP exposes it. Writable, and it reads back exactly what you wrote until the next election clears it. |
| `popePreviousFactionID` | `int`<br />read/write | The faction the current pope came from. Writable, but ⚠ only with the id of a faction that is PRESENT in this campaign: the papal tab of the faction scroll dereferences it without checking, so an empty slot or a dead faction crashes there. Nothing else reads it. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getCardinal

```
collegeOfCardinals:getCardinal(index: int) -> cardinal?
```

A cardinal by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. cardinalNum-1. |

**Returns** `cardinal?` — nil when the index is out of range.

### getElectionResult

```
collegeOfCardinals:getElectionResult(index: int) -> cardinal?
```

One vote from the last election, 0-based. The index is bounds-checked against `electionResultsCount`, which is the list this indexes.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. electionResultsCount-1. |

**Returns** `cardinal?` — nil when the index is out of range.
