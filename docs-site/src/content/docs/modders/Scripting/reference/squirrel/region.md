---
title: "Region"
description: "A region of the campaign map."
slug: modders/scripting/reference/squirrel/region
titleCaseHeadings: false
---

A region of the campaign map. Addressed by id; regions are created with the map and never destroyed.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `armyCount` | `int`<br />read-only | Armies in the region. |
| `colourBlue` | `int`<br />read/write | The map_regions.tga blue channel, 0-255. |
| `colourGreen` | `int`<br />read/write | The map_regions.tga green channel, 0-255. |
| `colourRed` | `int`<br />read/write | The map_regions.tga red channel, 0-255. |
| `devastatedTileCount` | `int`<br />read/write | Devastated fertile tiles. Writing it really resizes: growing scorches fertile tiles in map order, shrinking un-scorches the most recent ones, and both keep the tile flag and the region's list in step. Capped at the region's fertile tile count. |
| `displayName` | `string`<br />read/write | The province name shown to the player. Writing it sets the persisted override, so the rename survives a save. |
| `edgeOfMapTileCount` | `int`<br />read-only | Tiles truncated by the map edge. |
| `faction` | `Faction?`<br />read/write | Who owns the region. Writing it runs the real capture path - settlement, garrison, shroud and borders all move and the capture triggers fire. |
| `famineThreat` | `int`<br />read/write | 0 ok, 1 hungry, 2-4 famine levels. |
| `farmingLevel` | `int`<br />read/write | The region's farming level. |
| `fertileTileCount` | `int`<br />read-only | Farmable tiles. |
| `fortCount` | `int`<br />read-only | Forts in the region. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `harvestSuccess` | `int`<br />read/write | 0 poor, 1 normal, 2 good, 3 excellent. |
| `id` | `int`<br />read-only | The region id. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `internalRoad` | `Road?`<br />read/write | The region's internal road. Writing it goes through the engine's own setter; the previous road stays alive, the road manager owns it. |
| `isPeninsular` | `bool`<br />read-only | Whether the region is a peninsula - it shares a coastline with only one other land region. A map-BUILD flag: written once while map.rwm is baked, read only by the coastline build in that same pass. |
| `isSea` | `bool`<br />read-only | Whether this is a sea region. |
| `isWasteland` | `bool`<br />read-only | Whether this is a wasteland region. |
| `landingPointCount` | `int`<br />read-only | Invasion landing points. |
| `landMass` | `LandMass?`<br />read-only | The land mass. |
| `legionName` | `string`<br />read/write | The legion name LABEL, the descr_regions key - the same string you read back. Writing it moves the label and re-resolves the legion description behind it in one step, so a label no region has used yet becomes a new legion. Empty is refused. |
| `loyaltyFactionId` | `int`<br />read/write | The faction the region reverts to - the sub-faction rebels spawning here are stamped with, and the border colour the map draws when the region has no owner. Saved, so a write persists. -1 means no faction in particular. |
| `mercenaryPool` | `MercenaryPool?`<br />read/write | The mercenary pool recruiting works from here. Writing it repoints the region but does not add it to the pool's own list. |
| `name` | `string`<br />read-only | The internal name from descr_regions.txt. |
| `neighbourCount` | `int`<br />read-only | Land frontiers. |
| `patrolPointCount` | `int`<br />read-only | Coastal patrol waypoints. |
| `portEntranceX` | `int`<br />read/write | The region's recorded port ENTRANCE, x - where a port built here is placed. It does not move a port that already stands there. The tile must be inside this region. |
| `portEntranceY` | `int`<br />read/write | The region's recorded port entrance, y. See portEntranceX. |
| `rebelDisplayName` | `string`<br />read/write | The rebel name shown to the player. |
| `rebelType` | `string`<br />read/write | The rebel faction that spawns here, as its descr_rebel_factions.txt key. Writing it goes through the engine's setter, which moves the key and the localised name together. |
| `resourceCount` | `int`<br />read-only | Map resources in the region. |
| `resourceTypeMask` | `int`<br />read/write | Bit N set when the region has resource type N - the mask recruitment conditions read. Only the first 32 fit, so use hasResourceType past that; a write leaves bits 32 and up untouched rather than clearing them. |
| `roadLevel` | `int`<br />read/write | 0 none, 1 dirt, 2 paved, 3 highway. Writing it re-stamps the road tiles. |
| `seaConnectedCount` | `int`<br />read-only | Regions reachable by sea. |
| `seaImportCount` | `int`<br />read-only | Regions sending trade fleets here. |
| `settlement` | `Settlement?`<br />read-only | The region's MAIN settlement - the one that decides who owns the province. Secondaries are reached with settlementAt(i) for i >= 1. Read-only: moving the main role is a transfer of region ownership and everything hanging off it, not a pointer swap. |
| `settlementCount` | `int`<br />read-only | Settlements standing in the region, of any owner: the main one plus its secondaries. |
| `settlementName` | `string`<br />read/write | The settlement's name. Writing it retitles the settlement standing here. |
| `settlementX` | `int`<br />read/write | The region's recorded settlement SITE, x - where a settlement founded here is placed and what the region-to-region move costs are measured between. It does NOT move a settlement that already stands here; nothing can. The tile must be inside this region, and each half is checked against the current other half. |
| `settlementY` | `int`<br />read/write | The region's recorded settlement site, y. See settlementX. |
| `tileCount` | `int`<br />read-only | Tiles the region covers. |
| `tradeValue` | `int`<br />read/write | The region's raw trade income. Recomputed every end of round from the road links and the landing frontiers; your value holds until then. Signed. |
| `triumphValue` | `int`<br />read/write | What holding the region is worth. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `watchtowerCount` | `int`<br />read-only | Watchtowers in the region. |

## Methods

### army

```
Region.army(index: int) -> Army?
```

An army by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Army?`

### devastatedTile

```
Region.devastatedTile(index: int) -> Tile?
```

A devastated tile by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Tile?`

### edgeOfMapTile

```
Region.edgeOfMapTile(index: int) -> Tile?
```

A map-edge tile by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Tile?`

### enemySettlementsTo

```
Region.enemySettlementsTo(factionId: int) -> int
```

Settlements here hostile to a faction, counting secondaries.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `int`

### fertileTile

```
Region.fertileTile(index: int) -> Tile?
```

A farmable tile by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Tile?`

### fort

```
Region.fort(index: int) -> Fort?
```

A fort by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Fort?`

### hasFaction

```
Region.hasFaction(factionId: int) -> bool
```

Whether ANY settlement here - the main one or a secondary - belongs to a faction. Not the same question as who owns the region: only the main decides that.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### hasHiddenResource

```
Region.hasHiddenResource(name: string) -> bool
```

Whether a named hidden resource is here.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |

**Returns** `bool`

### hasResourceType

```
Region.hasResourceType(resourceType: int) -> bool
```

Whether a resource of this type is here.

| Parameter | Type | Description |
| --- | --- | --- |
| `resourceType` | `int` |  |

**Returns** `bool`

### hostileArmiesStrength

```
Region.hostileArmiesStrength(factionId: int) -> int
```

Total strength of armies here hostile to a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `int`

### isValid

```
Region.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### neighbour

```
Region.neighbour(index: int) -> NeighbourRegion?
```

A land frontier by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `NeighbourRegion?`

### neutralSettlementsTo

```
Region.neutralSettlementsTo(factionId: int) -> int
```

Settlements here neither hostile nor allied to a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `int`

### patrolPoint

```
Region.patrolPoint(index: int) -> Tile?
```

A coastal patrol waypoint by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Tile?`

### religionHistory

```
Region.religionHistory(religionId: int, turnsAgo: int) -> float?
```

How much of a religion the region held N turns ago. 0 is the live figure. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `religionId` | `int` |  |
| `turnsAgo` | `int` | 0 to 19. |

**Returns** `float?`

### resource

```
Region.resource(index: int) -> MapResource?
```

A map resource by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `MapResource?`

### resourcesValue

```
Region.resourcesValue() -> int
```

Summed trade value of every resource here.

**Returns** `int`

### seaConnected

```
Region.seaConnected(index: int) -> SeaConnectedRegion?
```

A sea frontier by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `SeaConnectedRegion?`

### seaImport

```
Region.seaImport(index: int) -> SeaConnectedRegion?
```

A sea frontier sending trade here, by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `SeaConnectedRegion?`

### setHiddenResource

```
Region.setHiddenResource(name: string, enable: bool) -> bool
```

Turn a named hidden resource on or off. Not saved - rebuilt from descr_regions.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |
| `enable` | `bool` |  |

**Returns** `bool`

### settlementAt

```
Region.settlementAt(index: int) -> Settlement?
```

A settlement by index. 0 is the main settlement - the one that decides who owns the province - and 1 .. settlementCount-1 are its secondaries, in attach order.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Settlement?`

### tileAt

```
Region.tileAt(index: int) -> Tile?
```

One of the region's tiles by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Tile?`

### watchtower

```
Region.watchtower(index: int) -> Watchtower?
```

A watchtower by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Watchtower?`
