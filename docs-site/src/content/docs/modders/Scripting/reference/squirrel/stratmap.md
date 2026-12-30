---
title: "stratMap"
description: "The strategy map: its dimensions and the roots of everything on it."
slug: modders/scripting/reference/squirrel/stratmap
titleCaseHeadings: false
---

The strategy map: its dimensions and the roots of everything on it. A table rather than an object, because there is only ever one map and Squirrel table slots cannot be live fields.

## Functions

### cameraX

```
stratMap.cameraX() -> float
```

Where the strategy camera is, in tiles.

**Returns** `float`

### cameraY

```
stratMap.cameraY() -> float
```

The same, along the other axis.

**Returns** `float`

### canCreateResource

**M2EX only.**

```
stratMap.canCreateResource(x: int, y: int, typeName: string) -> bool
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
stratMap.createResource(x: int, y: int, typeName: string) -> MapResource?
```

Create and register a resource using the console placement rules. References identify tiles, not instances.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `typeName` | `string` | Internal resource name. |

**Returns** `MapResource?` — Null on failure.

### findRegion

```
stratMap.findRegion(name: string) -> Region?
```

Find a region by its descr_regions name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |

**Returns** `Region?`

### findSettlement

```
stratMap.findSettlement(name: string) -> Settlement?
```

Find a settlement by its internal name. Walks the regions - a setup-time call, not a per-frame one.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |

**Returns** `Settlement?`

### findValidTileNear

```
stratMap.findValidTileNear(x: int, y: int, characterType: int) -> table?
```

Find a tile at or near a position a character of the given type can stand on. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `characterType` | `int` |  |

**Returns** `table?` — a {x, y} table, or null.

### height

```
stratMap.height() -> int
```

Map height in tiles.

**Returns** `int`

### hoveredTile

```
stratMap.hoveredTile() -> Tile?
```

The tile under the cursor - the same pick the game's own cursor makes. Null while the campaign UI is not up, while the cursor is over a game panel, or when it is not over the map.

**Returns** `Tile?` — The tile, or null.

### isInBounds

```
stratMap.isInBounds(x: int, y: int) -> bool
```

Whether a coordinate pair is on the map.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool`

### isLoaded

```
stratMap.isLoaded() -> bool
```

Whether a campaign map is open.

**Returns** `bool`

### jumpCamera

```
stratMap.jumpCamera(x: int, y: int) -> bool
```

Snap the strategy camera to a tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool`

### landConnection

```
stratMap.landConnection(index: int) -> table?
```

A sea ford's (land bridge's) coordinates.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `table?` — null when out of range.

### landConnectionCount

```
stratMap.landConnectionCount() -> int
```

How many cross-water land connections (sea fords, land bridges).

**Returns** `int`

### landMass

```
stratMap.landMass(index: int) -> LandMass?
```

A land mass by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `LandMass?`

### landMassCount

```
stratMap.landMassCount() -> int
```

How many continents and islands.

**Returns** `int`

### moveCamera

```
stratMap.moveCamera(x: int, y: int) -> bool
```

Slide the strategy camera to a tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool`

### movePath

```
stratMap.movePath(fromX: int, fromY: int, destX: int, destY: int, characterType: int, factionId: int) -> table?
```

The route the campaign pathfinder would walk between two tiles, without moving anything. Zones of control are ignored. One A* flood over the tile grid - fine in a handler or a setup pass, far too expensive per frame.

| Parameter | Type | Description |
| --- | --- | --- |
| `fromX` | `int` |  |
| `fromY` | `int` |  |
| `destX` | `int` |  |
| `destY` | `int` |  |
| `characterType` | `int` | movement class; -1 for any land mover. The naval class routes over water. |
| `factionId` | `int` | whose passability applies to settlements, docks and occupied tiles; -1 for terrain only. |

**Returns** `table?` — `{ cost, tiles }` - `tiles` is a one-based array of `{x, y}` from the starting tile to the destination. Null when a coordinate is off the map or no route exists.

### rebuildFrontiers

```
stratMap.rebuildFrontiers() -> bool
```

Recompute every region's frontier tile lists. Expensive - it walks the whole map.

**Returns** `bool`

### region

```
stratMap.region(id: int) -> Region?
```

A region by id.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` |  |

**Returns** `Region?` — null when out of range.

### regionCount

```
stratMap.regionCount() -> int
```

How many regions.

**Returns** `int`

### removeResource

**M2EX only.**

```
stratMap.removeResource(x: int, y: int) -> bool
```

Remove a resource during an idle local or observer turn. Refuses mined resources and pending merchant targets. Reacquire references after removal.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — True on success.

### setEnemyExtentsColour

```
stratMap.setEnemyExtentsColour(red: int, green: int, blue: int, alpha: int, borderAlpha: int) -> bool
```

Set the movement-extents colour for enemy armies. Shipped yellow is (255, 255, 0).

| Parameter | Type | Description |
| --- | --- | --- |
| `red` | `int` | 0-255. |
| `green` | `int` | 0-255. |
| `blue` | `int` | 0-255. |
| `alpha` | `int` | interior alpha 0-255; negative leaves it. |
| `borderAlpha` | `int` | rim alpha 0-255; negative leaves it. |

**Returns** `bool` — false when a colour channel is out of range.

### setOwnExtentsColour

```
stratMap.setOwnExtentsColour(red: int, green: int, blue: int, alpha: int, borderAlpha: int) -> bool
```

Set the movement-extents colour for your own armies. Shipped green is (0, 255, 32). A negative alpha leaves that alpha alone. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `red` | `int` | 0-255. |
| `green` | `int` | 0-255. |
| `blue` | `int` | 0-255. |
| `alpha` | `int` | interior alpha 0-255; negative leaves it. |
| `borderAlpha` | `int` | rim alpha 0-255; negative leaves it. |

**Returns** `bool` — false when a colour channel is out of range.

### setZocColour

```
stratMap.setZocColour(red: int, green: int, blue: int, alpha: int) -> bool
```

Set the zone-of-control colour. Shipped crimson is (190, 35, 30). `alpha` is the stamp weight, not a rim alpha; negative keeps the engine's own.

| Parameter | Type | Description |
| --- | --- | --- |
| `red` | `int` | 0-255. |
| `green` | `int` | 0-255. |
| `blue` | `int` | 0-255. |
| `alpha` | `int` | stamp weight 0-255; negative keeps the default. |

**Returns** `bool` — false when a colour channel is out of range.

### tile

```
stratMap.tile(x: int, y: int) -> Tile?
```

A tile by coordinates.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `Tile?` — null when off the map.

### tradeReturns

```
stratMap.tradeReturns() -> table
```

Debug: the trade wagons and boats each settlement and port keeps to send back home.

**Returns** `table` — { wagonsOn, shipsOn, places = [ { x, y, ships, total, homes = [ { name, count } ] } ] }

### viewCorners

```
stratMap.viewCorners() -> array?
```

The four ground corners of what the player can see, in tiles, as an array of { x, y } - the quad the native radar outlines.

**Returns** `array?` — null when the campaign UI is not up.

### volcano

```
stratMap.volcano(index: int) -> table?
```

A volcano's coordinates, as a {x, y} table.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `table?` — null when out of range.

### volcanoCount

```
stratMap.volcanoCount() -> int
```

How many volcanoes.

**Returns** `int`

### width

```
stratMap.width() -> int
```

Map width in tiles.

**Returns** `int`

### zoomCamera

```
stratMap.zoomCamera(distance: float) -> bool
```

Set the strategy camera zoom.

| Parameter | Type | Description |
| --- | --- | --- |
| `distance` | `float` |  |

**Returns** `bool`
