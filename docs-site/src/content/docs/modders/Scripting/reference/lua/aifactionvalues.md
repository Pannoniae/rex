---
title: "aiFactionValues"
description: "The campaign AI's absolute picture of one faction: population, territory, fleets, armies, free strength."
slug: modders/scripting/reference/lua/aifactionvalues
titleCaseHeadings: false
---

The campaign AI's absolute picture of one faction: population, territory, fleets, armies, free strength. Recomputed at the start of that faction's AI turn and read by every AI component through the turn, so it is at most one turn stale and a write biases exactly one turn.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `alliedBorderLength` | `int`<br />read/write | Border length shared with allies. |
| `armyCount` | `int`<br />read/write | How many land armies the faction has. |
| `averagePopulation` | `int`<br />read/write | Mean settlement population. |
| `enemyNum` | `int`<br />read/write | How many factions it is at war with. |
| `fleetCount` | `int`<br />read/write | How many navies the faction has. |
| `freeStrength` | `int`<br />read/write | Army strength not tied up in settlement garrisons - what the faction actually has available to attack with. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `immediateEnemyStrength` | `int`<br />read/write | Enemy strength already in or next to its regions. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `navalPowerPerFleet` | `int`<br />read/write | Mean navy strength. |
| `navalStrength` | `int`<br />read/write | Total navy strength. |
| `nonAlliedBorderLength` | `int`<br />read/write | Border length shared with factions that are not allies. |
| `productionValue` | `int`<br />read/write | Military production power, in army strength points per turn. |
| `protectorateOf` | `int`<br />read/write | The faction id this one is a protectorate of, or -1. Writing a value that is not a faction id is refused. |
| `strengthPerArmy` | `int`<br />read/write | Mean land army strength. |
| `tileCount` | `int`<br />read/write | Total area in map tiles. |
| `totalPopulation` | `int`<br />read/write | Total civilian population, protectorates excluded. |
| `totalStrength` | `int`<br />read/write | Total land army strength. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
