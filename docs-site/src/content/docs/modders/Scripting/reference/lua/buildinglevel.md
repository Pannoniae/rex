---
title: "buildingLevel"
description: "One tier of a building chain - wooden_wall inside hinterland_walls."
slug: modders/scripting/reference/lua/buildinglevel
titleCaseHeadings: false
---

One tier of a building chain - `wooden_wall` inside `hinterland_walls`. This is where the cost, the pictures, the display strings and all the capability lines live; the edbEntry above it holds only what the whole chain shares.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `availableCastle` | `bool`<br />read-only | Whether a castle may build this level. Always true on Rome, which has no city/castle split. |
| `availableCity` | `bool`<br />read-only | Whether a city may build this level. Always true on Rome. |
| `buildCost` | `int`<br />read/write | Construction cost in denarii. An item ALREADY in a construction queue keeps the price it was charged at enqueue time - that is banked game state and refunds pay out against it. |
| `buildTime` | `int`<br />read/write | Turns to build, which the engine calls construction points. Same caveat as buildCost for anything already queued. |
| `capabilityNum` | `int`<br />read-only | How many plain-value capability lines this level has. removeCapability decreases it and shifts every later line down one, so a loop that removes as it goes has to walk backwards. |
| `factionCapabilityNum` | `int`<br />read-only | How many lines are in the level's faction_capability block - the ones that apply faction-wide rather than to this settlement. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `genericBuildingPic` | `string`<br />read/write | Fallback card image, used for any culture with no culture-specific one. Setting it does not reload a texture already on screen - see setBuildingPic. |
| `genericBuildingPicConstructed` | `string`<br />read/write | Fallback image for the finished building in the info scroll. |
| `genericBuildingPicConstruction` | `string`<br />read/write | Fallback image for the building while it is still in the construction queue. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `name` | `string`<br />read/write | The level's internal name, as written in export_descr_buildings.txt. Renaming it re-resolves everything name-derived: the localised strings and all three picture paths, none of which will resolve unless the new name has entries too. |
| `recruitPoolNum` | `int`<br />read-only | How many lines are in the level's non-value capability list. ⚠ The name says recruit pools and usually that is what they are, but the same list also holds recruit, agent, agent_limit, ancillary and unit_limit lines - check capabilityType per entry. |
| `settlementMinLvl` | `int`<br />read/write | Smallest settlement tier that may build this level, as a SETTLEMENT_LEVEL index. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### addCapability

```
buildingLevel:addCapability(capability: int, value: int, bonus: bool, condition: string) -> capability
```

Append a plain-value capability line to this level. Appending is always safe, including to an empty list. The new line takes effect immediately: settlement and faction capability caches are recomputed before this returns.

| Parameter | Type | Description |
| --- | --- | --- |
| `capability` | `int` | Capability type - use the buildingCapability enum. |
| `value` | `int` |  |
| `bonus` | `bool` | True puts the value in the additive bonus half rather than the base. |
| `condition` | `string` | EDB condition text WITHOUT the requires keyword, e.g. "factions { england, france, }". Empty for unconditional. A condition that does not compile is refused and nothing is appended. |

**Returns** `capability` — The new line, or nil if it was refused.

### addFactionCapability

```
buildingLevel:addFactionCapability(capability: int, value: int, bonus: bool, condition: string) -> capability
```

Append a line to the level's faction_capability block - applies faction-wide rather than to the settlement holding the building. Arguments are addCapability's.

| Parameter | Type | Description |
| --- | --- | --- |
| `capability` | `int` |  |
| `value` | `int` |  |
| `bonus` | `bool` |  |
| `condition` | `string` |  |

**Returns** `capability`

### addRecruitPool

```
buildingLevel:addRecruitPool(eduIndex: int, initialSize: float, gainPerTurn: float, maxSize: float, exp: int, condition: string) -> recruitPool
```

Append a recruitment pool to this level. Refused on Rome, which has no pooling.

| Parameter | Type | Description |
| --- | --- | --- |
| `eduIndex` | `int` | EDU record index; out of range is refused. |
| `initialSize` | `float` |  |
| `gainPerTurn` | `float` |  |
| `maxSize` | `float` |  |
| `exp` | `int` | Starting experience of units from the pool. |
| `condition` | `string` | As addCapability's. |

**Returns** `recruitPool` — The new line, or nil if it was refused.

### getBuildingPic

```
buildingLevel:getBuildingPic(cultureID: int) -> string
```

This level's card image path for one culture, falling back to the generic one - the same answer the UI uses.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureID` | `int` |  |

**Returns** `string` — Path, or the empty string.

### getBuildingPicConstructed

```
buildingLevel:getBuildingPicConstructed(cultureID: int) -> string
```

The finished-building image path for one culture.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureID` | `int` |  |

**Returns** `string`

### getBuildingPicConstruction

```
buildingLevel:getBuildingPicConstruction(cultureID: int) -> string
```

The under-construction image path for one culture.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureID` | `int` |  |

**Returns** `string`

### getCapability

```
buildingLevel:getCapability(index: int) -> capability
```

One plain-value capability line, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `capability` — The line, or nil when the index is past the end.

### getFactionCapability

```
buildingLevel:getFactionCapability(index: int) -> capability
```

One line of the level's faction_capability block, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `capability`

### getLocalizedDescr

```
buildingLevel:getLocalizedDescr(factionID: int) -> string
```

The level's long description for one faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `string`

### getLocalizedDescrShort

```
buildingLevel:getLocalizedDescrShort(factionID: int) -> string
```

The level's short description for one faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `string`

### getLocalizedName

```
buildingLevel:getLocalizedName(factionID: int) -> string
```

The level's displayed name for one faction, after the faction -> culture -> generic fallback the engine applies.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `string`

### getRecruitPool

```
buildingLevel:getRecruitPool(index: int) -> recruitPool
```

One line of the level's non-value capability list, 0-based - usually a recruitment pool, sometimes an agent or a limit. Check capabilityType.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `recruitPool`

### removeCapability

```
buildingLevel:removeCapability(index: int) -> bool
```

Remove one plain-value capability line. The node and its guard are freed, capabilityNum drops and every later line shifts down one - so a loop that removes as it goes must walk backwards.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `bool` — False when the index does not resolve.

### removeFactionCapability

```
buildingLevel:removeFactionCapability(index: int) -> bool
```

Remove one faction_capability line. Same semantics as removeCapability.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `bool`

### removeRecruitPool

```
buildingLevel:removeRecruitPool(index: int) -> bool
```

Remove one line of the non-value capability list. Same semantics as removeCapability.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `bool`

### setBuildingPic

```
buildingLevel:setBuildingPic(cultureID: int, path: string) -> bool
```

Set this level's card image for one culture.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureID` | `int` | Culture index; out of range is refused, nothing is written. |
| `path` | `string` | Path to the image. |

**Returns** `bool` — False if the culture index is out of range or the level is gone.

### setBuildingPicConstructed

```
buildingLevel:setBuildingPicConstructed(cultureID: int, path: string) -> bool
```

Set the finished-building image for one culture.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureID` | `int` |  |
| `path` | `string` |  |

**Returns** `bool`

### setBuildingPicConstruction

```
buildingLevel:setBuildingPicConstruction(cultureID: int, path: string) -> bool
```

Set the under-construction image for one culture.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureID` | `int` |  |
| `path` | `string` |  |

**Returns** `bool`

### setLocalizedDescr

```
buildingLevel:setLocalizedDescr(factionID: int, descr: string) -> bool
```

Set the level's long description for one faction. Same persistence and same open-scroll caveat as setLocalizedName.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |
| `descr` | `string` |  |

**Returns** `bool`

### setLocalizedDescrShort

```
buildingLevel:setLocalizedDescrShort(factionID: int, descr: string) -> bool
```

Set the level's short description for one faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |
| `descr` | `string` |  |

**Returns** `bool`

### setLocalizedName

```
buildingLevel:setLocalizedName(factionID: int, name: string) -> bool
```

Set the level's displayed name for one faction. The override is kept by the engine and re-applied whenever the string table is re-resolved, so a later edit to the building does not silently revert it. An ALREADY OPEN scroll keeps its old text - the info scroll and the browser build their strings when they initialise.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` | Faction index, or a negative number for every faction. |
| `name` | `string` |  |

**Returns** `bool`
