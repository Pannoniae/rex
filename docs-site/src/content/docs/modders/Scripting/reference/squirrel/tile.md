---
title: "Tile"
description: "One tile of the strategy map."
slug: modders/scripting/reference/squirrel/tile
titleCaseHeadings: false
---

One tile of the strategy map. Addressed by its coordinates, so it never goes stale - `valid` means "this coordinate is on the current map".

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `battleSite` | `BattleSite?`<br />read-only | The famous battle fought on this tile. |
| `character` | `Character?`<br />read-only | The first character standing here. |
| `characterCount` | `int`<br />read-only | How many characters are standing here. |
| `choke` | `int`<br />read-only | Choke value; negative is a dead end. |
| `climate` | `int`<br />read-only | The climate index. |
| `devastationLevel` | `int`<br />read-only | 0 ok, 1-3 despoiled, 4 pillaged. |
| `earthquakeLevel` | `int`<br />read-only | Non-zero during an earthquake. |
| `factionId` | `int`<br />read-only | Which faction's influence covers the tile. |
| `floodLevel` | `int`<br />read-only | Non-zero while flooded. |
| `fort` | `Fort?`<br />read-only | The fort. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `groundType` | `int`<br />read-only | The strategic ground type index. |
| `groundTypeName` | `string`<br />read-only | The localised name of the tile's ground type, as the game's own tile panel writes it. Empty if the tile does not resolve. |
| `hasArmy` | `bool`<br />read-only | An army. |
| `hasCliff` | `bool`<br />read-only | A cliff. |
| `hasCrossing` | `bool`<br />read-only | A river ford. |
| `hasDock` | `bool`<br />read-only | A port dock. |
| `hasFort` | `bool`<br />read-only | A fort. |
| `hasNavy` | `bool`<br />read-only | A navy. |
| `hasPort` | `bool`<br />read-only | A port's land section. |
| `hasRiver` | `bool`<br />read-only | A river, river source or ford. |
| `hasRiverSource` | `bool`<br />read-only | A river source. |
| `hasRoad` | `bool`<br />read-only | A road the game actually draws. A terminus - roadLevel 4 - is a road END and answers false, matching the engine's own is_game_tile_road. |
| `hasSeaCrossing` | `bool`<br />read-only | A sea ford (land bridge). |
| `hasSettlement` | `bool`<br />read-only | A settlement. |
| `hasVolcano` | `bool`<br />read-only | A volcano. |
| `hasWatchtower` | `bool`<br />read-only | A watchtower. |
| `heat` | `int`<br />read-only | The climate's heat value. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isBorder` | `bool`<br />read-only | A region border tile. |
| `isCursorRestricted` | `bool`<br />read-only | Whether the map refuses cursor actions here - the engine shows only "Restricted area" on such a tile. |
| `isDeforested` | `bool`<br />read-only | Whether the forest has been cleared. |
| `isDevastated` | `bool`<br />read-only | Whether the devastation level is non-zero. |
| `isImpassable` | `bool`<br />read-only | Whether the ground type is impassable. |
| `isLand` | `bool`<br />read-only | Whether the tile is land. |
| `isLandCoast` | `bool`<br />read-only | Coast, land side. |
| `isScorched` | `bool`<br />read-only | Burned by a volcano or a fire. |
| `isSeaCoast` | `bool`<br />read-only | Coast, sea side. |
| `isTradeRoute` | `bool`<br />read-only | A natural trade route runs through. |
| `landmarkName` | `string`<br />read-only | The wonder standing on this tile, empty when there is none. Rome only. |
| `landmarkOwner` | `Faction?`<br />read-only | Who holds the wonder. Rome only. |
| `landmarkText` | `string`<br />read-only | The wonder's short description. Rome only. |
| `movementModifier` | `float`<br />read-only | The climate movement-point scalar for entering. |
| `port` | `Port?`<br />read-only | The port on this tile. Either half answers - the land section or the dock on the sea tile - with the same port. |
| `regionId` | `int`<br />read-only | Which region owns the tile. |
| `rememberedOwner` | `Faction?`<br />read-only | Who the player last saw holding this tile, while it is remembered rather than in sight. Null when it is visible, when fog is off, or when nothing was ever seen here. |
| `resource` | `MapResource?`<br />read-only | The map resource. |
| `road` | `Road?`<br />read-only | The road running through here. |
| `roadLevel` | `int`<br />read-only | 0 none, 1 dirt, 2 paved, 3 highway. |
| `settlement` | `Settlement?`<br />read-only | The settlement. |
| `stormLevel` | `int`<br />read-only | Non-zero while storming. |
| `terrainHeight` | `float`<br />read-only | Terrain height in metres. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `volcanoLevel` | `int`<br />read-only | Non-zero while erupting. |
| `watchtower` | `Watchtower?`<br />read-only | The watchtower. |
| `x` | `int`<br />read-only | Tile x. |
| `y` | `int`<br />read-only | Tile y. |

## Methods

### characterAt

```
Tile.characterAt(index: int) -> Character?
```

A character on this tile by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Character?`

### cursorAction

```
Tile.cursorAction(selected: Character) -> table?
```

What clicking this tile would do with a character selected, as { tooltip, mode, actionType, isAuto }.

| Parameter | Type | Description |
| --- | --- | --- |
| `selected` | `Character` | The selected character. |

**Returns** `table?` — null off the map or with no character.

### factionHasArmyNear

```
Tile.factionHasArmyNear(factionId: int) -> bool
```

Whether a faction has an army on or next to this tile. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### factionHasCharacterOn

```
Tile.factionHasCharacterOn(factionId: int) -> bool
```

Whether a faction has a character on this tile. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### isValid

```
Tile.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### rallyPointCount

```
Tile.rallyPointCount(faction: Faction) -> int
```

How many rally points a faction has in this tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` |  |

**Returns** `int` — The count, 0 when none.

### setChoke

```
Tile.setChoke(value: int) -> bool
```

Set the choke value.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` |  |

**Returns** `bool`

### setClimate

```
Tile.setClimate(climate: int) -> bool
```

Set the tile's climate, by index into descr_climates.txt. The climate lives on the map's vertex grid, but both the read and the write are the tile's CENTRE vertex - the one vertex of the nine around a tile that no neighbour shares - so this really does move one tile. Also re-derives the tile's climate movement-point scalar. Not saved: the vertex grid is not streamed to a savegame, so re-apply it on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `climate` | `int` | index into descr_climates.txt. |

**Returns** `bool` — false when the index is out of range.

### setDeforested

```
Tile.setDeforested(value: bool) -> bool
```

Clear or restore the forest. Also kicks the pathfinder's cost cache.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` |  |

**Returns** `bool`

### setDevastationLevel

```
Tile.setDevastationLevel(level: int) -> bool
```

Set the devastation level, clamped to 7.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `int` |  |

**Returns** `bool`

### setGroundType

```
Tile.setGroundType(groundType: int) -> bool
```

Set the ground type. Also kicks the pathfinder's per-tile cost cache.

| Parameter | Type | Description |
| --- | --- | --- |
| `groundType` | `int` |  |

**Returns** `bool`

### setMovementModifier

```
Tile.setMovementModifier(modifier: float) -> bool
```

Set the movement scalar. Also kicks the pathfinder's cost cache.

| Parameter | Type | Description |
| --- | --- | --- |
| `modifier` | `float` |  |

**Returns** `bool`
