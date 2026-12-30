---
title: "edbEntry"
description: "One building CHAIN from export_descr_buildings.txt - market, hinterland_roads."
slug: modders/scripting/reference/lua/edbentry
titleCaseHeadings: false
---

One building CHAIN from export_descr_buildings.txt - `market`, `hinterland_roads`. Holds what the whole chain shares (its classification, its flags, its name) plus the list of levels. Addressed by its record index, which is stable for the process and across save/load on the same data files.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `buildingID` | `int`<br />read/write | The chain's index in the database. Read-only - the write is refused with a log line. Saves store this index per building and replays store it as a byte, so reassigning it would corrupt every save made afterwards. |
| `buildingLevelCount` | `int`<br />read/write | How many levels the chain has. Read-only - the write is refused with a log line. Resizing the level array deletes it, which dangles every live building's level pointer, the UI's cached one and every build guard's cached level index. |
| `classification` | `int`<br />read/write | BUILDING_CLASSIFICATION: 0 fortification, 1 infrastructure, 2 military, 3 religious, 4 conversion, 5 guild, 6 other. Fortification and infrastructure are required to be unique within a settlement. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isCoreBuilding` | `int`<br />read/write | 1 if this is the settlement's core chain (the one whose level IS the settlement tier). An integer rather than a boolean: 0 or 1. |
| `isFarm` | `int`<br />read/write | 1 if the chain is farmland. |
| `isHinterland` | `int`<br />read/write | 1 if the chain is a hinterland (region-wide) building rather than a settlement one. |
| `isPort` | `int`<br />read/write | 1 if this chain is the port. 0/1 integer. |
| `isTemple` | `int`<br />read/write | 1 if this is a temple, which the mutual-exclusion rules treat specially. |
| `isWallBuilding` | `int`<br />read/write | 1 if this chain provides the settlement's defences - what the engine calls the defences building. |
| `localizedName` | `string`<br />read/write | The chain's displayed name - the heading the building browser puts over the whole tech-tree thread. Not the per-level name; that is buildingLevel:getLocalizedName. The override survives later edits to the building. |
| `name` | `string`<br />read/write | The chain's internal name, as written in export_descr_buildings.txt. Renaming rebuilds the name lookup and re-resolves everything name-derived; the OLD name stops working immediately, including for anything that looks buildings up by name. |
| `religionID` | `int`<br />read/write | Religion handle of the building, -1 for none - what a temple contributes to its region. Reads -1 and refuses writes on Rome, which has no per-building religion. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getBuildingLevel

```
edbEntry:getBuildingLevel(index: int) -> buildingLevel
```

One level of the chain, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `buildingLevel` — The level, or nil when the index is out of range.
