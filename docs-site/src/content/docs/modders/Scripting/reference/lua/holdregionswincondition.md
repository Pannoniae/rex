---
title: "holdRegionsWinCondition"
description: "A faction's victory condition."
slug: modders/scripting/reference/lua/holdregionswincondition
titleCaseHeadings: false
---

A faction's victory condition. Read-only - it is what descr_win_conditions.txt said, plus the text the campaign shows for it.

Held by faction rather than by its own identity, so the reference keeps working across a save and across the campaign replacing the condition.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `factionID` | `int`<br />read-only | The faction this condition belongs to. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isShortVictory` | `bool?`<br />read-only | Whether this is the short campaign's condition. Medieval II only; nil in Rome, which uses a different kind of condition for the short campaign rather than a flag - read `kindName` there. |
| `kind` | `int`<br />read-only | Which kind of condition this is, as a number. ⚠ The numbering is not the same in the two games - Rome has three kinds Medieval II does not, interleaved with the shared ones - so compare `kindName` instead. |
| `kindName` | `string`<br />read-only | Which kind of condition this is: "land_owner", "tycoon", "time_limit", "outlive_factions", "hold_regions", and in Rome "imperator", "take_rome" and "alexander_lives". "unknown" for anything that does not name itself. |
| `moneyTarget` | `int?`<br />read-only | The treasury that wins the campaign. Nil unless this is a treasury condition. |
| `numberOfRegions` | `int`<br />read-only | How many regions have to be held in total. Bigger than `regionsToHoldCount`, which counts only the ones named individually: the rest may be any regions at all. |
| `regionsToHoldCount` | `int`<br />read-only | How many regions this condition names by hand. 0 when it does not name any - a treasury or turn-limit condition, for instance. |
| `title` | `string`<br />read-only | The heading the campaign shows above this condition, in the player's language. |
| `turnLimit` | `int?`<br />read-only | The turn the campaign ends on. Nil unless this is a turn-limit condition. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getDescription

```
holdRegionsWinCondition:getDescription(faction: factionStruct) -> string?
```

The full text of the condition in the player's language, counted against one faction's current holdings - the same sentences the victory-conditions panel shows.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `factionStruct` | whose progress to count. |

**Returns** `string?` — nil for a null or dead faction.

### getRegionToHold

```
holdRegionsWinCondition:getRegionToHold(index: int) -> regionStruct?
```

The same entry as `getRegionToHoldName`, as a region.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. regionsToHoldCount-1. |

**Returns** `regionStruct?` — nil when the index is out of range, before the campaign map is loaded, or when the map has no region by that name.

### getRegionToHoldLength

```
holdRegionsWinCondition:getRegionToHoldLength(index: int) -> int?
```

How many turns in a row that region has to be held before it counts. 0 means owning it at the moment the rest of the condition comes true is enough, which is what every Rome campaign asks for.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. regionsToHoldCount-1. |

**Returns** `int?` — nil when the index is out of range.

### getRegionToHoldName

```
holdRegionsWinCondition:getRegionToHoldName(index: int) -> string?
```

The name of one of the regions that has to be held. This is the name as written in the campaign's victory conditions, which may be a region name or a settlement name.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. regionsToHoldCount-1. |

**Returns** `string?` — nil when the index is out of range.

### outlivesFaction

```
holdRegionsWinCondition:outlivesFaction(factionID: int) -> bool
```

Whether this condition requires a particular faction to be destroyed first.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` | the faction to test. |

**Returns** `bool` — false when it does not, and for every kind of condition that names no factions.
