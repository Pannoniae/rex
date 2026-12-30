---
title: "characterMoveData"
description: "Everything worth reaching inside a character's movement range, in one snapshot: the settlements, forts, resources, characters and armies the flood can get to or"
slug: modders/scripting/reference/lua/charactermovedata
titleCaseHeadings: false
---

Everything worth reaching inside a character's movement range, in one snapshot: the settlements, forts, resources, characters and armies the flood can get to or get NEXT to, plus the reachable tiles themselves.

A SNAPSHOT THE SCRIPT OWNS, unlike everything else on `character`. It does not track the map - build one, use it, throw it away inside the same turn.

TWO WAYS TO READ IT, over one storage. The six lists are plain 1-based arrays, so `table.sort`, `ipairs` and `table.remove` all work on them - and EOP's `d:getSettlement(0)` (0-based) and `d:sortSettlementsStrength()` are here too, reading and reordering those same arrays in place. `d:getFort(0)` and `d.forts[1]` are the same row table, before and after any sort.

Every list arrives sorted by `moveCost`, cheapest first.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `armies` | `moveDataArmy[]`<br />read-only | The stacks those characters COMMAND. A garrison sitting inside a settlement is not here; it is that settlement row's `strength`. |
| `armyCount` | `int`<br />read-only | `#armies`. |
| `character` | `character?`<br />read-only | The character this was built for. |
| `characterCount` | `int`<br />read-only | `#characters`. |
| `characters` | `moveDataCharacter[]`<br />read-only | Characters in range, this one excluded. |
| `fortCount` | `int`<br />read-only | `#forts`. |
| `forts` | `moveDataFort[]`<br />read-only | Forts in range, cheapest first. |
| `moveExtents` | `characterMovementExtents?`<br />read-only | The flood itself, for per-tile questions the lists do not answer. ⚠ a live view, not part of the snapshot - reading it re-asks the pathfinder. |
| `movePoints` | `float`<br />read-only | The pool the costs were charged against - the character's own points plus its army's. |
| `resourceCount` | `int`<br />read-only | `#resources`. |
| `resources` | `moveDataResource[]`<br />read-only | Map resources whose OWN tile is reachable - a resource is worked by standing on it, so there is no next-to fallback here. |
| `searchType` | `int`<br />read-only | The zone-of-control rules the flood was run under, as asked for. |
| `settlementCount` | `int`<br />read-only | `#settlements`. |
| `settlements` | `moveDataSettlement[]`<br />read-only | Settlements in range, cheapest first. 1-based. |
| `tileCount` | `int`<br />read-only | `#tiles`. |
| `tiles` | `moveDataTile[]`<br />read-only | Every tile reachable within `turns`, the character's own excluded. This is the long one - a few turns of cavalry is thousands of entries. |
| `turns` | `int`<br />read-only | The turn budget, as asked for. Every list is filtered to it, `tiles` included - which is the one place this differs from EOP, whose tile list carries whatever a wider cached flood reached. |
| `xCoord` | `int`<br />read-only | Where that character was standing. |
| `yCoord` | `int`<br />read-only | Where that character was standing. |

## Methods

### getArmy

```
characterMoveData:getArmy(index: int) -> moveDataArmy?
```

One army row. 0-based; `d.armies[index + 1]`.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. armyCount - 1. |

**Returns** `moveDataArmy?` — nil out of range.

### getCharacter

```
characterMoveData:getCharacter(index: int) -> moveDataCharacter?
```

One character row. 0-based; `d.characters[index + 1]`.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. characterCount - 1. |

**Returns** `moveDataCharacter?` — nil out of range.

### getFort

```
characterMoveData:getFort(index: int) -> moveDataFort?
```

One fort row. 0-based; `d.forts[index + 1]`.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. fortCount - 1. |

**Returns** `moveDataFort?` — nil out of range.

### getResource

```
characterMoveData:getResource(index: int) -> moveDataResource?
```

One resource row. 0-based; `d.resources[index + 1]`.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. resourceCount - 1. |

**Returns** `moveDataResource?` — nil out of range.

### getSettlement

```
characterMoveData:getSettlement(index: int) -> moveDataSettlement?
```

One settlement row, EOP-style. ⚠ 0-BASED, unlike `settlements`, which is a Lua array and starts at 1: `d:getSettlement(0)` and `d.settlements[1]` are the same row.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. settlementCount - 1. |

**Returns** `moveDataSettlement?` — nil out of range.

### getTile

```
characterMoveData:getTile(index: int) -> moveDataTile?
```

One reachable-tile row. 0-based; `d.tiles[index + 1]`.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. tileCount - 1. |

**Returns** `moveDataTile?` — nil out of range.

### sortArmiesDistance

```
characterMoveData:sortArmiesDistance()
```

Re-sort `armies` by `moveCost`, cheapest first.

### sortArmiesStrength

```
characterMoveData:sortArmiesStrength()
```

Re-sort `armies` by `strength`, strongest first.

### sortCharactersDistance

```
characterMoveData:sortCharactersDistance()
```

Re-sort `characters` by `moveCost`, cheapest first. Declared on EOP's type but never bound to Lua there.

### sortFortsDistance

```
characterMoveData:sortFortsDistance()
```

Re-sort `forts` by `moveCost`, cheapest first.

### sortFortsStrength

```
characterMoveData:sortFortsStrength()
```

Re-sort `forts` by garrison `strength`, strongest first.

### sortResourcesDistance

```
characterMoveData:sortResourcesDistance()
```

Re-sort `resources` by `moveCost`, cheapest first. Declared on EOP's type but never bound to Lua there.

### sortSettlementsDistance

```
characterMoveData:sortSettlementsDistance()
```

Re-sort `settlements` by `moveCost`, cheapest first. Already the order the digest arrives in, so this only undoes a sort of your own.

### sortSettlementsStrength

```
characterMoveData:sortSettlementsStrength()
```

Re-sort `settlements` by garrison `strength`, STRONGEST first.

### sortTilesDistance

```
characterMoveData:sortTilesDistance()
```

Re-sort `tiles` by `moveCost`, cheapest first. Declared on EOP's type but never bound to Lua there. ⚠ this is the long list.
