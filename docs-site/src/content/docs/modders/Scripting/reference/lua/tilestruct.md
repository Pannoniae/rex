---
title: "tileStruct"
description: "One tile of the strategy map."
slug: modders/scripting/reference/lua/tilestruct
titleCaseHeadings: false
---

One tile of the strategy map. Addressed by its coordinates, which never go stale - `valid` on a tile means "this coordinate is on the current map".

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `character` | `character?`<br />read-only | The first character on this tile, or nil. Use `getTileCharacterAtIndex` when more than one may be standing here. |
| `choke` | `int`<br />read/write | The choke/dead-end value the AI uses. Negative is a dead end, positive a choke point. |
| `climate` | `int`<br />read/write | The tile's climate index into descr_climates.txt. Writable: the climate lives on the map's vertex grid, but the read and the write are both the tile's CENTRE vertex, which is the one vertex of the nine around a tile that no neighbour shares. The write also re-derives the tile's climate movement-point scalar, the way loading map_climates.tga does. Not saved - the vertex grid is not streamed to a savegame, so re-apply it on load. |
| `coords` | `coordPair`<br />read-only | The tile's position as a `coordPair` - the same two numbers as `xCoord` and `yCoord`, which replaced it. Kept for compatibility with scripts written against older versions. |
| `devastationLevel` | `int`<br />read/write | 0 ok, 1-3 despoiled, 4 pillaged. Clamped to 7 on write. |
| `earthquakeLevel` | `int`<br />read-only | Non-zero while an earthquake is on this tile. A flag, not a magnitude - no reader ever looked at a strength and the save only ever had one bit. |
| `factionID` | `int`<br />read-only | Which faction's influence covers this tile, or -1. |
| `floodLevel` | `int`<br />read-only | Non-zero while flooded. |
| `fort` | `fortStruct?`<br />read-only | The fort on this tile, or nil. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `groundType` | `int`<br />read/write | The tile's strategic ground type. Writing it also kicks the pathfinder's per-tile cost cache, so the new cost is used from the next move rather than a few turns later. |
| `hasArmy` | `bool`<br />read-only | An army is here. |
| `hasCliff` | `bool`<br />read-only | A cliff. |
| `hasCrossing` | `bool`<br />read-only | A river ford. |
| `hasDock` | `bool`<br />read-only | A port dock is here. |
| `hasFort` | `bool`<br />read-only | A fort stands here. |
| `hasNavy` | `bool`<br />read-only | A navy is here. |
| `hasPort` | `bool`<br />read-only | A port's land section is here. |
| `hasRiver` | `bool`<br />read-only | Whether a river, a river source or a ford is on this tile. |
| `hasRiverSource` | `bool`<br />read-only | A river source. |
| `hasRoad` | `bool`<br />read-only | Any nonzero roadLevel, a terminus (roadLevel 4) included - EOP's own semantics. The engine draws no road on a terminus. |
| `hasSeaCrossing` | `bool`<br />read-only | A sea ford (land bridge). |
| `hasSettlement` | `bool`<br />read-only | A settlement stands here. |
| `hasVolcano` | `bool`<br />read-only | A volcano. |
| `hasWatchtower` | `bool`<br />read-only | A watchtower is here. |
| `heatValue` | `int`<br />read-only | The heat value of the tile's climate, from descr_climates.txt. |
| `height` | `float`<br />read/write | Terrain height in metres: the mean of the nine map vertices around the tile. The write is refused - the corner and edge vertices are shared with the eight neighbouring tiles, and the aerial map bakes its terrain mesh from the grid at map open, so a write would move the neighbours and not the visible ground. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isBorder` | `bool`<br />read-only | A region border tile. |
| `isDeforested` | `bool`<br />read/write | Whether the forest on this tile has been cleared. Writing it also kicks the pathfinder's cost cache. |
| `isDevastated` | `bool`<br />read-only | Whether devastationLevel is non-zero. |
| `isImpassible` | `bool`<br />read-only | Whether the ground type is one of the impassable ones. |
| `isLand` | `int`<br />read/write | Whether the tile is land - read off the tile's ground type, there is no `isLand` byte in this engine. The write is refused because choosing WHICH land or sea type is yours to make: write `groundType`. |
| `isLandCoast` | `bool`<br />read-only | A coastal tile on the land side. |
| `isScorched` | `bool`<br />read-only | Burned by a volcano or a fire. Persists and decays over turns. |
| `isSeaCoast` | `bool`<br />read-only | A coastal tile on the sea side. |
| `isTradeRoute` | `bool`<br />read-only | A natural trade route runs through here. |
| `mpModifier` | `float`<br />read/write | The climate movement-point scalar for entering this tile. Writing it also kicks the pathfinder's cost cache. |
| `port` | `portStruct?`<br />read-only | The port standing on this tile, or nil. Either half answers: EOP returns whatever port object is on the tile, and the dock on the sea tile is one. Here both halves hand back the same port, keyed on its land section. |
| `regionID` | `int`<br />read/write | Which region owns this tile. The write is refused: a tile's region is stored on the tile AND in six per-region index lists plus the frontier graph, and nothing in the engine moves a tile between regions - map_regions.tga decides it at map build. |
| `resource` | `tradeResource?`<br />read-only | The map resource on this tile, or nil. |
| `road` | `roadStruct?`<br />read/write | The road running through this tile, or nil. The write is refused: the road owns its tile list and stamps this pointer onto every tile on it, so a single tile cannot join a road the road does not know about. |
| `roadLevel` | `int`<br />read-only | 0 none, 1 dirt, 2 paved, 3 highway. |
| `settlement` | `settlementStruct?`<br />read-only | The settlement on this tile, or nil. |
| `stormLevel` | `int`<br />read-only | Non-zero while storming. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `volcanoLevel` | `int`<br />read-only | Non-zero while the volcano on this tile is erupting. |
| `watchtower` | `watchtowerStruct?`<br />read-only | The watchtower on this tile, or nil. |
| `xCoord` | `int`<br />read-only | The tile's x coordinate. |
| `yCoord` | `int`<br />read-only | The tile's y coordinate. |

## Methods

### factionHasArmyNearTile

```
tileStruct:factionHasArmyNearTile(factionID: int) -> bool
```

Whether a faction has an army adjacent to or on this tile. Medieval II only - Rome keeps no per-tile influence bitmask.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### factionHasCharacterOnTile

```
tileStruct:factionHasCharacterOnTile(factionID: int) -> bool
```

Whether a faction has a character standing on this tile. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### getTileCharacterAtIndex

```
tileStruct:getTileCharacterAtIndex(index: int) -> character?
```

A character on this tile by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `character?` — nil when the index is out of range.

### getTileCharacterCount

```
tileStruct:getTileCharacterCount() -> int
```

How many characters are standing on this tile.

**Returns** `int`
