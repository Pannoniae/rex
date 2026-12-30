---
title: "aiLongTermGoalDirector"
description: "A faction's long-term goal director: who it wants to fight, who it wants to ally with, how hard it defends and whether it is planning a landing."
slug: modders/scripting/reference/lua/ailongtermgoaldirector
titleCaseHeadings: false
---

A faction's long-term goal director: who it wants to fight, who it wants to ally with, how hard it defends and whether it is planning a landing. Held by faction id, so it stays usable outside `onCalculateLTGD`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiFaction` | `aiFaction?`<br />read/write | The AI controller that owns this director. The write is refused: it is the back-pointer to whoever new'ed this object, and repointing it re-parents nothing - the old owner still deletes this director and the new one still has its own. |
| `consideringNavalInvasion` | `bool`<br />read/write | Whether the director is currently planning an overseas landing. |
| `faction` | `factionStruct?`<br />read/write | The faction whose goals this director manages. Refused as a write - it is the director's identity. |
| `freeStrengthEnemy` | `int`<br />read/write | Total enemy military strength in a position to reach this faction, as the last assessment measured it. Recomputed at the start of the faction's AI turn, so a write biases this turn only. |
| `freeStrengthEnemyBalance` | `float`<br />read/write | That strength as a proportion of the faction's own. ⚠ A float - older versions typed this row as an int and handed scripts the float's raw bit pattern, so a script that used to print a huge meaningless integer now prints something like 1.4. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `longTermPolicy` | `int`<br />read/write | 0 intense war, 1 normal war, 2 skirmish, 3 build up, 4 survive. Out-of-range writes are refused. |
| `longTermTroopStatus` | `int`<br />read/write | 0 way too few troops, 1 insufficient, 2 barely adequate, 3 enough. |
| `navalTargetRegionID` | `int`<br />read/write | The region a naval invasion would land in, or -1 for none. Writing an id that is not a region is refused. |
| `stagingRegionID` | `int`<br />read/write | The region the invasion force would embark from, or -1 for none. |
| `trustedAllyEnemiesBitfield` | `int`<br />read/write | Bit N is set when faction N is at war with one of this faction's trusted allies. ⚠ Only the first 32 factions fit; `isTrustedAllyEnemy` is correct past faction 31. Writing replaces the whole low word. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getInvasionTargetNum

```
aiLongTermGoalDirector:getInvasionTargetNum(regionID: int) -> int
```

How many settlements in a region and its immediate neighbours belong to a faction this director currently intends to invade.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionID` | `int` |  |

**Returns** `int` — 0 for an id that is not a region.

### getInvasionTargetPriority

```
aiLongTermGoalDirector:getInvasionTargetPriority(regionID: int) -> int
```

The same walk, summing invade priorities instead of counting. A neighbouring region's settlements contribute half.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionID` | `int` |  |

**Returns** `int` — 0 for an id that is not a region.

### getLongTermGoalValues

```
aiLongTermGoalDirector:getLongTermGoalValues(targetFactionID: int) -> decisionValuesLTGD?
```

This faction's whole stance towards one other faction - the numbers the director wrote and the ones it will act on.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFactionID` | `int` | the other faction's id. |

**Returns** `decisionValuesLTGD?` — nil for an id this director has no row for.

### getlongTermGoalValues

```
aiLongTermGoalDirector:getlongTermGoalValues(targetFactionID: int) -> decisionValuesLTGD?
```

**Deprecated.** getLongTermGoalValues

Historical spelling of `getLongTermGoalValues` - the same call. Kept for compatibility with scripts written against older versions.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFactionID` | `int` | the other faction's id. |

**Returns** `decisionValuesLTGD?` — nil for an id this director has no row for.

### isTrustedAlly

```
aiLongTermGoalDirector:isTrustedAlly(targetFactionID: int) -> bool
```

Whether a faction is a trusted ally: allied, and the director has not written it off as a future target.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFactionID` | `int` | the other faction's id. |

**Returns** `bool`

### isTrustedAllyEnemy

```
aiLongTermGoalDirector:isTrustedAllyEnemy(targetFaction: factionStruct) -> bool
```

Whether a faction is at war with one of this faction's trusted allies. Correct past faction 31, unlike the bitfield.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFaction` | `factionStruct` | the faction to test. |

**Returns** `bool` — false for a dead or null reference.

### regionsBordersOnlyTrusted

```
aiLongTermGoalDirector:regionsBordersOnlyTrusted(regionID: int) -> bool
```

Whether every land neighbour of a region belongs to us or to a trusted ally - i.e. whether the region needs a garrison at all.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionID` | `int` |  |

**Returns** `bool` — false for an id that is not a region.

### reset

```
aiLongTermGoalDirector:reset() -> bool
```

Clear every stance this director holds. The next assessment rebuilds them from scratch; calling this outside the AI turn leaves the faction with no opinions until then.

**Returns** `bool` — always true.
