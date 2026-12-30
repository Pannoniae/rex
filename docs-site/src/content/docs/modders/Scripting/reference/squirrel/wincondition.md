---
title: "WinCondition"
description: "A faction's victory condition, as written in the campaign's victory-conditions file."
slug: modders/scripting/reference/squirrel/wincondition
titleCaseHeadings: false
---

A faction's victory condition, as written in the campaign's victory-conditions file. Read-only throughout.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `factionId` | `int`<br />read-only | The faction this condition belongs to. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isShortVictory` | `bool?`<br />read-only | Whether this is the short campaign's condition. Medieval II only; null in Rome, which uses a different kind of condition rather than a flag. |
| `kind` | `int`<br />read-only | Which kind of condition this is, as a number. ⚠ The numbering differs between the two games; compare `kindName` instead. |
| `kindName` | `string`<br />read-only | Which kind of condition this is: "land_owner", "tycoon", "time_limit", "outlive_factions", "hold_regions", and in Rome "imperator", "take_rome" and "alexander_lives". |
| `moneyTarget` | `int?`<br />read-only | The treasury that wins the campaign. Null unless this is a treasury condition. |
| `regionsRequired` | `int`<br />read-only | How many regions have to be held in total, counting the ones named individually and any others. 0 for a condition that does not count regions. |
| `regionToHoldCount` | `int`<br />read-only | How many regions the condition names by hand. 0 when it names none. |
| `title` | `string`<br />read-only | The heading shown above this condition, in the player's language. |
| `turnLimit` | `int?`<br />read-only | The turn the campaign ends on. Null unless this is a turn-limit condition. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### descriptionFor

```
WinCondition.descriptionFor(faction: Faction) -> string?
```

The full text of the condition in the player's language, counted against one faction's current holdings.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` | whose progress to count. |

**Returns** `string?` — null for a null or dead faction.

### isValid

```
WinCondition.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### outlivesFaction

```
WinCondition.outlivesFaction(factionId: int) -> bool
```

Whether this condition requires a particular faction to be destroyed first.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool` — false when it does not.

### regionToHold

```
WinCondition.regionToHold(index: int) -> Region?
```

The same entry as `regionToHoldName`, as a region.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. regionToHoldCount-1. |

**Returns** `Region?` — null when the index is out of range, before the campaign map is loaded, or when no region has that name.

### regionToHoldName

```
WinCondition.regionToHoldName(index: int) -> string?
```

The name of one named region, as written in the victory conditions - which may be a region name or a settlement name.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. regionToHoldCount-1. |

**Returns** `string?` — null when the index is out of range.

### regionToHoldTurns

```
WinCondition.regionToHoldTurns(index: int) -> int?
```

How many turns in a row that region has to be held before it counts. 0 means owning it when the rest of the condition comes true is enough.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. regionToHoldCount-1. |

**Returns** `int?` — null when the index is out of range.
