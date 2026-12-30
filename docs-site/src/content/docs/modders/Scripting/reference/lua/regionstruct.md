---
title: "regionStruct"
description: "A region of the campaign map."
slug: modders/scripting/reference/lua/regionstruct
titleCaseHeadings: false
---

A region of the campaign map. Addressed by id; regions are created with the map and never destroyed, so the reference is good for the whole campaign.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `armyCount` | `int`<br />read/write | The same value as `stacksNum` - both names address the same member. Kept for compatibility with scripts written against older versions. |
| `colorBlue` | `int`<br />read/write | The region's map_regions.tga blue channel, 0-255. |
| `colorGreen` | `int`<br />read/write | The region's map_regions.tga green channel, 0-255. |
| `colorRed` | `int`<br />read/write | The region's map_regions.tga red channel, 0-255. |
| `devastatedTilesCount` | `int`<br />read/write | How many of the region's fertile tiles are devastated. Writing it really resizes: growing scorches fertile tiles in map order, shrinking un-scorches the most recently devastated ones, and both keep the tile's `scorched` flag and the region's list in step the way the engine's own scorch and harvest passes do. Capped at the number of fertile tiles in the region. |
| `faction` | `factionStruct?`<br />read/write | Who owns the region. Writing it runs the real capture path, so the settlement, the garrison, the shroud and the borders all move and the capture triggers fire (queued, not inline). Refused for a region with no settlement. |
| `famineThreat` | `int`<br />read/write | 0 ok, 1 hungry, 2-4 famine levels. |
| `farmingLevel` | `int`<br />read/write | The region's farming level. |
| `fertileTilesCount` | `int`<br />read/write | How many of the region's tiles are farmable. |
| `fortCount` | `int`<br />read/write | The same value as `fortsNum`. Kept for compatibility with scripts written against older versions. |
| `fortsNum` | `int`<br />read/write | How many forts are in the region. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `harvestSuccess` | `int`<br />read/write | 0 poor, 1 normal, 2 good, 3 excellent. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isSea` | `bool`<br />read/write | Whether this is a sea region. The write is refused - it decides whether the region has a settlement, an owner and an economy, and it is baked into map.rwm. |
| `isWasteland` | `bool`<br />read-only | Whether this is a wasteland region. |
| `landingPointsCount` | `int`<br />read/write | How many invasion landing points the region has. |
| `landMass` | `landMass?`<br />read/write | The land mass this region belongs to. Derived from the coastline; the write is refused. |
| `legioName` | `string`<br />read/write | The legion name LABEL, the descr_regions key - the same string you read back. Writable: the write moves the label and re-resolves the legion description behind it in one step, the way the map parser and the strat editor do, so a label no region has used yet becomes a new legion rather than an error. An empty label is refused. |
| `localizedName` | `string`<br />read/write | The province name shown to the player. Writing it sets the persisted override, so the rename survives a save. |
| `localizedRebelsName` | `string`<br />read/write | The rebel name shown to the player. |
| `loyaltyFactionID` | `int`<br />read/write | The faction this region reverts to - the sub-faction rebels spawning here are stamped with, and the border colour the map draws when the region has no owner. Read from descr_strat at map build and writable; it is saved, so a write persists. -1 (no faction in particular) is accepted. |
| `mercPool` | `mercPool?`<br />read/write | The mercenary pool recruiting works from in this region. ⚠ Writing it repoints the region, but does NOT add the region to the pool's own list. |
| `neighbourRegionsNum` | `int`<br />read/write | How many land frontiers the region has. |
| `patrolPointsCount` | `int`<br />read/write | How many coastal patrol waypoints the region has. |
| `peninsular` | `bool`<br />read/write | Whether the region shares a coastline with only one other land region. The write is refused: this is a map-BUILD flag, written once while map.rwm is baked and read only by the coastline build in that same pass. Nothing looks at it while a campaign runs. |
| `portEntranceXCoord` | `int`<br />read/write | The region's recorded port ENTRANCE, from map_regions.tga: what `has_valid_port_position` tests and where a port built here is placed. Writable, but it does not move a port that already stands there - that is a land building plus a dock, paired at construction. The tile must be inside this region. |
| `portEntranceYCoord` | `int`<br />read/write | See `portEntranceXCoord`. |
| `rebelType` | `string`<br />read/write | The rebel faction that spawns here, as its descr_rebel_factions.txt key. Writing it goes through the engine's own setter, which moves the key AND the localised name together. (This used to READ the localised name, duplicating `localizedRebelsName`; it now reads the key, which is what the write takes.) |
| `regionCapital` | `settlementStruct?`<br />read/write | The same member as `settlement`. Kept for compatibility with scripts written against older versions. |
| `regionCapitalX` | `int`<br />read/write | The same member as `settlementXCoord`. Kept for compatibility with scripts written against older versions. |
| `regionCapitalY` | `int`<br />read/write | The same member as `settlementYCoord`. Kept for compatibility with scripts written against older versions. |
| `regionID` | `int`<br />read/write | The region's id. The write is refused: this is the region's identity - its slot in the world map, the key every tile and frontier points at, and the handle you are holding. |
| `regionName` | `string`<br />read/write | The internal name from descr_regions.txt. The write is refused: it is the key map.rwm, descr_strat and every campaign script resolve through. `localizedName` is the display name. |
| `resourceCount` | `int`<br />read/write | The same value as `resourcesNum`. Kept for compatibility with scripts written against older versions. |
| `resourcesNum` | `int`<br />read/write | How many map resources are in the region. |
| `resourceTypesBitMap` | `int`<br />read/write | Bit N is set when the region has resource type N - the mask `resource X` recruitment conditions read. Only the first 32 types fit the integer, so past 31 use `hasResourceType`; a write leaves bits 32 and up exactly as they were rather than clearing them. Stamped from descr_regions at map build and re-derived on load, so your value holds for the session. |
| `roadLevel` | `int`<br />read/write | 0 none, 1 dirt, 2 paved, 3 highway. Writing it goes through the engine's setter, which re-stamps the road tiles. |
| `roadToPort` | `roadStruct?`<br />read/write | The region's internal road. Writing it goes through MAP_REGIONS::add_internal_road, the engine's own setter. The previous road is not destroyed - the road manager owns every road and this is a borrowed pointer - it just stops being the region's internal one. |
| `seaConnectedRegionsCount` | `int`<br />read/write | How many regions this one can reach by sea. |
| `seaImportRegionsCount` | `int`<br />read/write | How many regions send trade fleets to this one. |
| `settlement` | `settlementStruct?`<br />read/write | The region's MAIN settlement - the one that decides who owns the province - or nil. Secondaries are reached with `getSettlement(i)` for i >= 1. The write is refused: moving the main role is a transfer of region ownership, the region's resources, its trade links and its listeners onto another settlement, and the outgoing main has to become a secondary rather than vanish - no engine call does that as one operation. To put a NEW settlement into an empty region, use `factionStruct:addSettlement`. |
| `settlementCount` | `int`<br />read-only | How many settlements stand in the region, of any owner: the main one plus its secondaries. 0 for a sea or wasteland region, or a land one campaign setup never filled. |
| `settlementName` | `string`<br />read/write | The settlement's name. Writing it retitles the settlement standing in the region, not the region's default. |
| `settlementXCoord` | `int`<br />read/write | The region's recorded settlement SITE, from map_regions.tga - where a settlement founded here is placed, where a horde flees to, and what the region-to-region movement costs are measured between. Writable, but ⚠ it does NOT move a settlement that already stands here: nothing can, the strat map refuses to move a settlement object. The tile must be inside this region. |
| `settlementYCoord` | `int`<br />read/write | See `settlementXCoord`. ⚠ Each half is validated against the current other half, so a two-step move whose intermediate tile leaves the region is refused on the first step. |
| `stacksNum` | `int`<br />read/write | How many armies are in the region. |
| `tileCount` | `int`<br />read/write | How many tiles the region covers. |
| `tilesBorderingEdgeOfMapCount` | `int`<br />read/write | How many of the region's tiles were truncated by the map edge. |
| `totalTradeValue` | `int`<br />read/write | The region's raw trade income. Recomputed every end of round from the road links and the landing frontiers; your value is what the region's trade income is taken from until then. Signed - trade capabilities subtract from it - so negatives are accepted. |
| `triumphValue` | `int`<br />read/write | What holding this region is worth to a faction. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `watchtowerCount` | `int`<br />read/write | The same value as `watchtowersNum`. Kept for compatibility with scripts written against older versions. |
| `watchtowersNum` | `int`<br />read/write | How many watchtowers are in the region. |

## Methods

### getArmy

```
regionStruct:getArmy(index: int) -> armyStruct?
```

An army in the region by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. stacksNum-1. |

**Returns** `armyStruct?` — nil when out of range.

### getDevastatedTile

```
regionStruct:getDevastatedTile(index: int) -> tileStruct?
```

A devastated tile by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. devastatedTilesCount-1. |

**Returns** `tileStruct?` — nil when out of range.

### getEnemySettsToFaction

```
regionStruct:getEnemySettsToFaction(factionID: int) -> int
```

How many settlements here are hostile to a faction, counting secondaries.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `int`

### getFertileTile

```
regionStruct:getFertileTile(index: int) -> tileStruct?
```

One of the region's farmable tiles by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. fertileTilesCount-1. |

**Returns** `tileStruct?` — nil when out of range.

### getFort

```
regionStruct:getFort(index: int) -> fortStruct?
```

A fort in the region by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. fortsNum-1. |

**Returns** `fortStruct?` — nil when out of range.

### getHiddenResource

```
regionStruct:getHiddenResource(name: string) -> bool
```

Whether the region has a named hidden resource.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | the name from export_descr_buildings.txt. |

**Returns** `bool` — false for an unknown name.

### getHostileArmiesStrength

```
regionStruct:getHostileArmiesStrength(factionID: int) -> int
```

The total strength of armies in this region hostile to a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `int`

### getLandingPoint

```
regionStruct:getLandingPoint(index: int) -> landingPoint?
```

An invasion landing point by index: the coastal land tile, the movement cost to the settlement, and the sea tile a fleet must reach to unload there.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. landingPointsCount-1. |

**Returns** `landingPoint?` — nil when out of range.

### getNeighbour

```
regionStruct:getNeighbour(index: int) -> neighbourRegion?
```

A land frontier by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. neighbourRegionsNum-1. |

**Returns** `neighbourRegion?` — nil when out of range.

### getNeutralSettsToFaction

```
regionStruct:getNeutralSettsToFaction(factionID: int) -> int
```

How many settlements here are neither hostile nor allied to a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `int`

### getRegionSeaEdge

```
regionStruct:getRegionSeaEdge(index: int) -> tileStruct?
```

A coastal patrol waypoint by index - one of the tiles a navy visits patrolling this region's coast.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. patrolPointsCount-1. |

**Returns** `tileStruct?` — nil when out of range.

### getReligionHistory

```
regionStruct:getReligionHistory(religionID: int, turnsAgo: int) -> float?
```

How much of a religion the region held a number of turns ago. 0 turns ago is the live figure. Medieval II only - Rome keeps a dominant-cult summary, not a per-religion history.

| Parameter | Type | Description |
| --- | --- | --- |
| `religionID` | `int` |  |
| `turnsAgo` | `int` | 0 to 19. |

**Returns** `float?` — nil in Rome or for an out-of-range argument.

### getResource

```
regionStruct:getResource(index: int) -> tradeResource?
```

A map resource in the region by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. resourcesNum-1. |

**Returns** `tradeResource?` — nil when out of range.

### getResourcesValue

```
regionStruct:getResourcesValue() -> int
```

The summed trade value of every map resource in the region.

**Returns** `int`

### getSeaConnectedRegion

```
regionStruct:getSeaConnectedRegion(index: int) -> seaConnectedRegion?
```

A sea frontier by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. seaConnectedRegionsCount-1. |

**Returns** `seaConnectedRegion?` — nil when out of range.

### getSeaImportRegion

```
regionStruct:getSeaImportRegion(index: int) -> seaConnectedRegion?
```

A sea frontier that sends trade to this region, by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. seaImportRegionsCount-1. |

**Returns** `seaConnectedRegion?` — nil when out of range.

### getSettlement

```
regionStruct:getSettlement(index: int) -> settlementStruct?
```

A settlement in the region by index. Index 0 is the MAIN settlement - the one that decides who owns the province - and 1 .. settlementCount-1 are its secondaries, in the order they were attached.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. settlementCount-1. |

**Returns** `settlementStruct?` — nil when out of range.

### getStack

```
regionStruct:getStack(index: int) -> armyStruct?
```

The same call as `getArmy`. Kept for compatibility with scripts written against older versions.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `armyStruct?` — nil when out of range.

### getTile

```
regionStruct:getTile(index: int) -> tileStruct?
```

One of the region's tiles by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. tileCount-1. |

**Returns** `tileStruct?` — nil when out of range.

### getTileBorderingEdgeOfMap

```
regionStruct:getTileBorderingEdgeOfMap(index: int) -> tileStruct?
```

A tile truncated by the map edge, by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. tilesBorderingEdgeOfMapCount-1. |

**Returns** `tileStruct?` — nil when out of range.

### getWatchtower

```
regionStruct:getWatchtower(index: int) -> watchtowerStruct?
```

A watchtower in the region by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. watchtowersNum-1. |

**Returns** `watchtowerStruct?` — nil when out of range.

### hasFaction

```
regionStruct:hasFaction(factionID: int) -> bool
```

Whether ANY settlement here - the main one or a secondary - belongs to a faction. Not the same question as who owns the region: only the main settlement decides that.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### hasResourceType

```
regionStruct:hasResourceType(resourceID: int) -> bool
```

Whether the region has a resource of the given type. Correct past resource 31, unlike `resourceTypesBitMap`.

| Parameter | Type | Description |
| --- | --- | --- |
| `resourceID` | `int` |  |

**Returns** `bool`

### setHiddenResource

```
regionStruct:setHiddenResource(name: string, enable: bool) -> bool
```

Turn a named hidden resource on or off for this region. Not saved - it is rebuilt from descr_regions on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |
| `enable` | `bool` |  |

**Returns** `bool` — false for an unknown name.
