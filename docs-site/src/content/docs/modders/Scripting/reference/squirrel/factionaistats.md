---
title: "FactionAiStats"
description: "The campaign AI's absolute picture of one faction."
slug: modders/scripting/reference/squirrel/factionaistats
titleCaseHeadings: false
---

The campaign AI's absolute picture of one faction. Recomputed at the start of that faction's AI turn, so it is at most one turn stale and a write biases exactly one turn.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `alliedBorderLength` | `int`<br />read/write | Border shared with allies. |
| `armyCount` | `int`<br />read/write | How many land armies. |
| `armyStrength` | `int`<br />read/write | Total land army strength. |
| `averageArmyStrength` | `int`<br />read/write | Mean land army strength. |
| `averageNavyStrength` | `int`<br />read/write | Mean navy strength. |
| `averageSettlementPopulation` | `int`<br />read/write | Mean settlement population. |
| `borderLength` | `int`<br />read/write | Border shared with factions that are not allies. |
| `contestedEnemyStrength` | `int`<br />read/write | Enemy strength already in or next to its regions. |
| `enemyFactionCount` | `int`<br />read/write | How many factions it is at war with. |
| `freeArmyStrength` | `int`<br />read/write | Army strength not tied up in garrisons - what it can actually attack with. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `navyCount` | `int`<br />read/write | How many navies. |
| `navyStrength` | `int`<br />read/write | Total navy strength. |
| `population` | `int`<br />read/write | Total civilian population, protectorates excluded. |
| `productionPower` | `int`<br />read/write | Military production power, in army strength points per turn. |
| `protectorId` | `int`<br />read/write | The faction id it is a protectorate of, or -1. A value that is not a faction id is refused. |
| `tileCount` | `int`<br />read/write | Total area in map tiles. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
FactionAiStats.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
