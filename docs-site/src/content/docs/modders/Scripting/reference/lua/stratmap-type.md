---
title: "stratMap"
description: "The strategy map."
slug: modders/scripting/reference/lua/stratmap-type
titleCaseHeadings: false
---

The strategy map. A process-lifetime singleton, reached as `M2TW.stratMap`; it is valid between campaigns too, and `isLoaded` is how you ask whether a map is open.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `isLoaded` | `bool`<br />read/write | Whether a campaign map is open. Everything else on this type reads 0 or nil while it is false. The write is refused: this is not a flag, it is whether a campaign is loaded, and the only write behind it would open or close the world map underneath the running script. |
| `landConnectionsNum` | `int`<br />read/write | How many cross-water land connections the map has - sea fords (land bridges), the green map_features.tga marks an army can walk across. The write is refused: map_features.tga fills the list at map build and the region frontier graph is keyed on it. |
| `landMassNum` | `int`<br />read/write | How many land masses (continents and islands) the map has. The write is refused: the land masses are a partition of the regions derived from the coastline, not a list you can lengthen. |
| `mapHeight` | `int`<br />read/write | Map height in tiles. The write is refused: it sizes the tile array and the vertex grid, so only regenerating map.rwm can change it. |
| `mapWidth` | `int`<br />read/write | Map width in tiles. The write is refused: the width is the stride of the tile array, of the vertex grid and of every region's tile-index list, so only regenerating map.rwm can change it. |
| `regionsNum` | `int`<br />read/write | How many regions the map has. The write is refused: this is the length of the region array, and a region is built out of map_regions.tga - there is no runtime way to add one. |
| `volcanoesNum` | `int`<br />read/write | How many volcanoes the map has. The write is refused: a volcano is a tile, so a bare count cannot say which - the engine's own placement is WORLD_MAP::set_volcano. |

## Methods

### canCreateResource

**M2EX only.**

```
stratMap:canCreateResource(x: int, y: int, typeName: string) -> bool
```

Check runtime resource placement without changing the map.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `typeName` | `string` | Internal resource name. |

**Returns** `bool`

### createResource

**M2EX only.**

```
stratMap:createResource(x: int, y: int, typeName: string) -> tradeResource?
```

Create and register a resource using the console placement rules. References identify tiles, not instances.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `typeName` | `string` | Internal resource name. |

**Returns** `tradeResource?` — Nil on failure.

### findValidTileNearTile

```
stratMap:findValidTileNearTile(x: int, y: int, characterType: int) -> int, int
```

Find a tile at or near a position that a character of the given type can stand on. Returns TWO numbers, never nil - when nothing suitable is found it hands back the tile it was given. Medieval II only: Rome has no spawn-position search and always returns the input tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `characterType` | `int` | a characterType enum value. |

**Returns** `int` — Tile x.

**Returns** `int` — Tile y.

### getLandConnection

```
stratMap:getLandConnection(index: int) -> coordPair?
```

A cross-water land connection's (sea ford's) coordinates.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. landConnectionsNum-1. |

**Returns** `coordPair?` — nil when the index is out of range.

### getLandMass

```
stratMap:getLandMass(index: int) -> landMass?
```

A land mass by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. landMassNum-1. |

**Returns** `landMass?` — nil when the index is out of range.

### getMovePath

```
stratMap:getMovePath(fromX: int, fromY: int, destX: int, destY: int) -> stratMovePath?
```

The route the campaign pathfinder would walk between two tiles, without moving anything. A `stratMovePath`: `totalTiles`, `totalCost` and `getPathCoords(index)`, whose index 0 is the DESTINATION and whose last index is the starting tile. Ignores zones of control, and no faction's passability applies - it is the terrain route. One A* flood over the tile grid: fine in a handler, far too expensive per frame.

| Parameter | Type | Description |
| --- | --- | --- |
| `fromX` | `int` |  |
| `fromY` | `int` |  |
| `destX` | `int` |  |
| `destY` | `int` |  |

**Returns** `stratMovePath?` — nil when a coordinate is off the map or no route exists.

### getRegion

```
stratMap:getRegion(index: int) -> regionStruct?
```

A region by id. Callable either way - `M2TW.stratMap.getRegion(2)` is what EOP documents, and `M2TW.stratMap:getRegion(2)` works too. That holds for every row on this table.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. regionsNum-1. |

**Returns** `regionStruct?` — nil when the id is out of range.

### getRegionByName

```
stratMap:getRegionByName(name: string) -> regionStruct?
```

Find a region by its internal name from descr_regions.txt.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | e.g. "London_Province". |

**Returns** `regionStruct?` — nil for an unknown name.

### getSettlement

```
stratMap:getSettlement(name: string) -> settlementStruct?
```

Find a settlement by its internal name - the `name` field, not the renamable `localizedName`. Secondary settlements are included. Walks every faction's settlement list, so treat it as a setup-time call, not a per-frame one.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | the unlocalised settlement name from descr_strat. |

**Returns** `settlementStruct?` — nil when no settlement carries that name.

### getTile

```
stratMap:getTile(x: int, y: int) -> tileStruct?
```

A tile by coordinates.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `tileStruct?` — nil when the tile is off the map.

### getVolcanoCoords

```
stratMap:getVolcanoCoords(index: int) -> coordPair?
```

A volcano's coordinates.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. volcanoesNum-1. |

**Returns** `coordPair?` — nil when the index is out of range.

### isInBounds

```
stratMap:isInBounds(x: int, y: int) -> bool
```

Whether a coordinate pair is on the map.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool`

### jumpCamera

```
stratMap:jumpCamera(xCoord: int, yCoord: int) -> bool
```

Snap the strategy camera to a tile. Same operation as `stratmap.camera.jump`.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |

**Returns** `bool` — false when there is no strategy map open.

### moveCamera

```
stratMap:moveCamera(xCoord: int, yCoord: int) -> bool
```

Slide the strategy camera to a tile. Same operation as `stratmap.camera.move`.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |

**Returns** `bool` — false when there is no strategy map open.

### rebuildFrontiers

```
stratMap:rebuildFrontiers() -> bool
```

Recompute every region's frontier tile lists. Expensive - it walks the whole map. Call it after moving borders, not per turn.

**Returns** `bool` — false when there is no map open.

### removeResource

**M2EX only.**

```
stratMap:removeResource(x: int, y: int) -> bool
```

Remove a resource during an idle local or observer turn. Refuses mined resources and pending merchant targets. Reacquire references after removal.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — True on success.

### replaceTile

```
stratMap:replaceTile(label: string, xCoord: int, yCoord: int, filename: string, weather: string, dayTime: string) -> bool
```

Point a strategy tile at a different custom battlefield - the runtime equivalent of a line in custom_tiles_db.txt, and it wins over one. The override is not saved, so re-apply it after loading. `dayTime` works on both games; `weather` is honoured on Medieval II only, and Rome logs and ignores it.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |
| `filename` | `string` | the .wfc name, not a path. |
| `weather` | `string` | e.g. "clear". Medieval II only. |
| `dayTime` | `string` | Medieval II: sunrise, morning, midday, afternoon, sunset, night. Rome: midnight, sunrise, mid_morning, morning, midday, sunset, mid_evening, night. An unknown word keeps the default. |

**Returns** `bool` — true when the tile and the filename are both valid.

### setEnemyExtentsColor

```
stratMap:setEnemyExtentsColor(r: int, g: int, b: int, a: int, border: int) -> bool
```

Set the movement-extents colour for enemy armies. Same units and rules as `setOwnExtentsColor`; the shipped yellow is (255, 255, 0).

| Parameter | Type | Description |
| --- | --- | --- |
| `r` | `int` | 0-255. |
| `g` | `int` | 0-255. |
| `b` | `int` | 0-255. |
| `a` | `int` | interior alpha 0-255; negative leaves it. |
| `border` | `int` | rim alpha 0-255; negative leaves it. |

**Returns** `bool` — false when a colour channel is out of range.

### setOwnExtentsColor

```
stratMap:setOwnExtentsColor(r: int, g: int, b: int, a: int, border: int) -> bool
```

Set the movement-extents colour for your own armies. Channels are 0-255 sRGB and are converted into the linear scene for you, so the shipped green is (0, 255, 32). `a` is the interior fill alpha and `border` the boundary rim alpha, both 0-255; pass a negative one to leave that alpha alone. Takes effect on the next overlay draw and is not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `r` | `int` | 0-255. |
| `g` | `int` | 0-255. |
| `b` | `int` | 0-255. |
| `a` | `int` | interior alpha 0-255; negative leaves it. |
| `border` | `int` | rim alpha 0-255; negative leaves it. |

**Returns** `bool` — false when a colour channel is out of range.

### setZocColor

```
stratMap:setZocColor(r: int, g: int, b: int, a: int) -> bool
```

Set the zone-of-control colour. Same units as `setOwnExtentsColor`; the shipped crimson is (190, 35, 30). `a` is the ZoC stamp weight rather than a rim alpha - the ZoC has no rim - and a negative one keeps the engine's own.

| Parameter | Type | Description |
| --- | --- | --- |
| `r` | `int` | 0-255. |
| `g` | `int` | 0-255. |
| `b` | `int` | 0-255. |
| `a` | `int` | stamp weight 0-255; negative keeps the default. |

**Returns** `bool` — false when a colour channel is out of range.

### startDrawModelAt

```
stratMap:startDrawModelAt(modelId: int, x: int, y: int, sizeMultiplier: float) -> bool
```

Draw a model registered with `M2TWEOP.addModelToGame` at a tile, with nothing behind it - no object, no selection, no fog of war. Calling it again with the same id at another tile draws it in both places; `stopDrawModel` takes them all down.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelId` | `int` | the id given to M2TWEOP.addModelToGame. |
| `x` | `int` |  |
| `y` | `int` |  |
| `sizeMultiplier` | `float` | 1.0 is the model's own size. |

**Returns** `bool` — true when the model id and the tile are both valid.

### stopDrawModel

```
stratMap:stopDrawModel(modelId: int) -> bool
```

Take down every model drawn under this id, at every tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelId` | `int` |  |

**Returns** `bool` — true when something was being drawn under that id.

### zoomCamera

```
stratMap:zoomCamera(distance: float) -> bool
```

Set the strategy camera zoom. Same operation as `stratmap.camera.zoom`.

| Parameter | Type | Description |
| --- | --- | --- |
| `distance` | `float` |  |

**Returns** `bool` — false when there is no strategy map open.
