---
title: "EDB"
description: "The buildings database."
slug: modders/scripting/reference/lua/edb
titleCaseHeadings: false
---

The buildings database. Everything here edits the LIVE database: an edit applies immediately, to every settlement, and is NOT saved - the engine writes no database tables into a save, so a script that changes the EDB has to re-apply its changes on load from its own state.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `castlePort` | `edbEntry`<br />read-only | The chain the engine treats as a castle's port. Same as `port` on Rome. |
| `coreCastleBuilding` | `edbEntry`<br />read-only | The core chain of a castle. Rome has no castles and no second core building, so it reads the same chain as coreCityBuilding. |
| `coreCityBuilding` | `edbEntry`<br />read-only | The core chain of a city - the one whose level IS the settlement tier. |
| `hiddenResourceCount` | `int`<br />read-only | How many hidden resources the database declares. Hidden resources are what `hidden_resource` build guards test against. |
| `port` | `edbEntry`<br />read-only | The chain the engine treats as a city's port. Rome has a single port building and returns it for both this and castlePort. |

## Functions

### addBuildingCapability

```
EDB.addBuildingCapability(edbEntry: edbEntry, level: int, capability: int, value: int, bonus: bool) -> capability
```

Legacy form of buildingLevel:addCapability. Unconditional - this form takes no condition string.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `level` | `int` |  |
| `capability` | `int` |  |
| `value` | `int` |  |
| `bonus` | `bool` |  |

**Returns** `capability`

### addBuildingPool

```
EDB.addBuildingPool(edbEntry: edbEntry, level: int, eduIndex: int, initialSize: float, gainPerTurn: float, maxSize: float, exp: int, condition: string) -> recruitPool
```

Legacy form of buildingLevel:addRecruitPool.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `level` | `int` |  |
| `eduIndex` | `int` |  |
| `initialSize` | `float` |  |
| `gainPerTurn` | `float` |  |
| `maxSize` | `float` |  |
| `exp` | `int` |  |
| `condition` | `string` |  |

**Returns** `recruitPool`

### addEopBuildEntry

```
EDB.addEopBuildEntry(edbEntry: edbEntry, newIndex: int) -> edbEntry
```

Create a new building chain as a full copy of an existing one, registered under a script-chosen id. Every level, capability, recruit pool and guard is duplicated, so editing the copy never touches the original. Unlike EOP's version the new chain is a REAL chain: it is appended to the database, `getBuildingNum` counts it, it can be built, and every settlement already on the map has its internal per-chain arrays grown to fit it. It is given a derived name (`<original>_eop<newIndex>`) because the engine stores a building by NAME in the save and two chains cannot share one; set `.name` on the returned entry to choose your own. ⚠ NOT SAVED. The engine writes no database into a save, and nothing re-creates a script chain before a loading save rebuilds its settlements - so buildings of this chain are dropped when that save is loaded, one log line each. Treat the chain as something you re-create from your own state every session, and do not let the player build one they will lose.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` | The chain to copy. |
| `newIndex` | `int` | Your id for the new chain. NOT the record index - it is a key into a script-owned map, so pick something above the chain count (EOP's docs say above 127) and it will never collide. Reusing a live id is refused. |

**Returns** `edbEntry` — The new chain, or nil when the id or the derived name is taken, or a guard in the original cannot be copied.

### getBuildingByID

```
EDB.getBuildingByID(index: int) -> edbEntry
```

Look a building chain up by its record index. Chains created by `addEopBuildEntry` are also found here, under the script id they were created with - but only when that id is past the end of the real table, so a low id can never hide a real chain.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `edbEntry` — The chain, or nil when nothing has that index or script id.

### getBuildingByName

```
EDB.getBuildingByName(buildingname: string) -> edbEntry
```

Look a building chain up by its internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `buildingname` | `string` |  |

**Returns** `edbEntry` — The chain, or nil when no chain has that name.

### getBuildingCapability

```
EDB.getBuildingCapability(edbEntry: edbEntry, level: int, index: int) -> capability
```

Legacy form of buildingLevel:getCapability.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `level` | `int` |  |
| `index` | `int` |  |

**Returns** `capability`

### getBuildingCapabilityNum

```
EDB.getBuildingCapabilityNum(edbEntry: edbEntry, level: int) -> int
```

Legacy form of buildingLevel.capabilityNum.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `level` | `int` |  |

**Returns** `int`

### getBuildingNum

```
EDB.getBuildingNum() -> int
```

How many building chains the database holds.

**Returns** `int`

### getBuildingPool

```
EDB.getBuildingPool(edbEntry: edbEntry, level: int, index: int) -> recruitPool
```

Legacy form of buildingLevel:getRecruitPool.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `level` | `int` |  |
| `index` | `int` |  |

**Returns** `recruitPool`

### getBuildingPoolNum

```
EDB.getBuildingPoolNum(edbEntry: edbEntry, level: int) -> int
```

Legacy form of buildingLevel.recruitPoolNum.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `level` | `int` |  |

**Returns** `int`

### getEopBuildEntry

```
EDB.getEopBuildEntry(index: int) -> edbEntry
```

A chain created by `addEopBuildEntry`, by the id it was created with.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | The script id passed to addEopBuildEntry. |

**Returns** `edbEntry` — The chain, or nil when no script chain has that id.

### getGuild

```
EDB.getGuild(index: int) -> guild
```

A guild by index. Always nil on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `guild`

### getGuildByName

```
EDB.getGuildByName(name: string) -> guild
```

A guild by internal name. Always nil on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |

**Returns** `guild`

### getGuildNum

```
EDB.getGuildNum() -> int
```

How many guilds the database holds. Always 0 on Rome.

**Returns** `int`

### removeBuildingCapability

```
EDB.removeBuildingCapability(edbEntry: edbEntry, level: int, index: int) -> bool
```

Legacy form of buildingLevel:removeCapability.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `level` | `int` |  |
| `index` | `int` |  |

**Returns** `bool`

### removeBuildingPool

```
EDB.removeBuildingPool(edbEntry: edbEntry, level: int, index: int) -> bool
```

Legacy form of buildingLevel:removeRecruitPool.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `level` | `int` |  |
| `index` | `int` |  |

**Returns** `bool`

### setBuildingLocalizedDescr

```
EDB.setBuildingLocalizedDescr(edbEntry: edbEntry, newName: string, level: int, factionID: int) -> bool
```

Legacy form of buildingLevel:setLocalizedDescr.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `newName` | `string` |  |
| `level` | `int` |  |
| `factionID` | `int` |  |

**Returns** `bool`

### setBuildingLocalizedDescrShort

```
EDB.setBuildingLocalizedDescrShort(edbEntry: edbEntry, newName: string, level: int, factionID: int) -> bool
```

Legacy form of buildingLevel:setLocalizedDescrShort.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `newName` | `string` |  |
| `level` | `int` |  |
| `factionID` | `int` |  |

**Returns** `bool`

### setBuildingLocalizedName

```
EDB.setBuildingLocalizedName(edbEntry: edbEntry, newName: string, level: int, factionID: int) -> bool
```

Legacy form of buildingLevel:setLocalizedName.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `newName` | `string` |  |
| `level` | `int` |  |
| `factionID` | `int` |  |

**Returns** `bool`

### setBuildingPic

```
EDB.setBuildingPic(edbEntry: edbEntry, newPic: string, level: int, cultureID: int) -> bool
```

Legacy form of buildingLevel:setBuildingPic.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `newPic` | `string` |  |
| `level` | `int` |  |
| `cultureID` | `int` |  |

**Returns** `bool`

### setBuildingPicConstructed

```
EDB.setBuildingPicConstructed(edbEntry: edbEntry, newPic: string, level: int, cultureID: int) -> bool
```

Legacy form of buildingLevel:setBuildingPicConstructed.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `newPic` | `string` |  |
| `level` | `int` |  |
| `cultureID` | `int` |  |

**Returns** `bool`

### setBuildingPicConstruction

```
EDB.setBuildingPicConstruction(edbEntry: edbEntry, newPic: string, level: int, cultureID: int) -> bool
```

Legacy form of buildingLevel:setBuildingPicConstruction.

| Parameter | Type | Description |
| --- | --- | --- |
| `edbEntry` | `edbEntry` |  |
| `newPic` | `string` |  |
| `level` | `int` |  |
| `cultureID` | `int` |  |

**Returns** `bool`
