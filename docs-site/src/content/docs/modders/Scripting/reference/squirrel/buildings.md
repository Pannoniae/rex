---
title: "buildings"
description: "The buildings database."
slug: modders/scripting/reference/squirrel/buildings
titleCaseHeadings: false
---

The buildings database. Everything here edits the LIVE database: an edit applies immediately, to every settlement, and is NOT saved - the engine writes no database tables into a save, so a script that changes the database re-applies its changes on load from its own state.
Writes run functional checks only: they refuse what would corrupt the engine and allow everything a player merely could not do.

## Functions

### addCapability

```
buildings.addCapability(level: BuildingLevel, chain: int, capabilityType: int, value: int, bonus: bool, condition: string) -> BuildingCapability?
```

Append a value capability to one of the level's lists. Takes effect immediately - the settlement and faction capability caches are recomputed before this returns.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `chain` | `int` |  |
| `capabilityType` | `int` |  |
| `value` | `int` |  |
| `bonus` | `bool` | True puts the value in the additive bonus half. |
| `condition` | `string` | Condition text WITHOUT the `requires` keyword, e.g. "factions { england, }". Empty for unconditional; one that does not compile is refused. |

**Returns** `BuildingCapability?` — The new line, or null if refused.

### addRecruitPool

```
buildings.addRecruitPool(level: BuildingLevel, unitIndex: int, initialSize: float, gainPerTurn: float, maxSize: float, experience: int, retrainOnly: bool, condition: string) -> BuildingRecruitPool?
```

Append a recruitment pool. Refused on Rome, which has no pooling.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `unitIndex` | `int` |  |
| `initialSize` | `float` |  |
| `gainPerTurn` | `float` |  |
| `maxSize` | `float` |  |
| `experience` | `int` |  |
| `retrainOnly` | `bool` | Retrain here but do not recruit fresh. |
| `condition` | `string` |  |

**Returns** `BuildingRecruitPool?`

### availableToFaction

```
buildings.availableToFaction(building: BuildingType, factionType: int) -> bool
```

Can this faction build ANY level of the chain? Reads the live per-level faction mask - the fold of the chain's restrictions, each level's build guard and the upgrade edges - not what the file literally said.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `factionType` | `int` |  |

**Returns** `bool`

### byIndex

```
buildings.byIndex(index: int) -> BuildingType?
```

A chain by record index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `BuildingType?`

### byName

```
buildings.byName(name: string) -> BuildingType?
```

A chain by its internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |

**Returns** `BuildingType?`

### capability

```
buildings.capability(level: BuildingLevel, chain: int, index: int) -> BuildingCapability?
```

One capability line, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `chain` | `int` |  |
| `index` | `int` |  |

**Returns** `BuildingCapability?`

### capabilityBase

```
buildings.capabilityBase(node: BuildingCapability) -> float
```

The line's base value; -1 means it contributes through the bonus instead.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |

**Returns** `float`

### capabilityBonus

```
buildings.capabilityBonus(node: BuildingCapability) -> float
```

The line's additive bonus.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |

**Returns** `float`

### capabilityCategory

```
buildings.capabilityCategory(node: BuildingCapability) -> int
```

The line's CAPABILITY_CATEGORY: 0 value, 1 recruit, 2 agent, 3 agent limit, 4 ancillary, 5 recruitment pool. Decides which payload field means anything.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |

**Returns** `int`

### capabilityCount

```
buildings.capabilityCount(level: BuildingLevel, chain: int) -> int
```

How many lines one of a level's three capability lists holds. removeCapability drops it and shifts every later line down one, so a loop that removes as it goes has to walk backwards.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `chain` | `int` | 0 value capabilities, 1 recruitment and agents, 2 faction capabilities. |

**Returns** `int`

### capabilityDisplayRef

```
buildings.capabilityDisplayRef(node: BuildingCapability) -> int
```

The line's UI display control: -1 engine auto-text, -2 hidden, otherwise an index into the database's display-string table.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |

**Returns** `int`

### capabilityInitialUnits

```
buildings.capabilityInitialUnits(node: BuildingCapability) -> float
```

Pool starting size; 0 unless the line is a pool, and always 0 on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |

**Returns** `float`

### capabilityMaxUnits

```
buildings.capabilityMaxUnits(node: BuildingCapability) -> float
```

Pool cap.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |

**Returns** `float`

### capabilityPayload

```
buildings.capabilityPayload(node: BuildingCapability) -> int
```

The line's subject - a capability type, an agent type, an ancillary or a unit index, depending on the category. They are one union.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |

**Returns** `int`

### capabilityReplenishment

```
buildings.capabilityReplenishment(node: BuildingCapability) -> float
```

Pool replenishment per turn.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |

**Returns** `float`

### capabilityRetrainOnly

```
buildings.capabilityRetrainOnly(node: BuildingCapability) -> bool
```

Can this pool only retrain, not recruit fresh?

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |

**Returns** `bool`

### chainByScriptId

```
buildings.chainByScriptId(scriptId: int) -> BuildingType?
```

A chain created through the EOP skin's `EDB.addEopBuildEntry`, by the script id it was created with. Nil for anything created through `createChain`, which takes no id - this exists so the two skins can see each other's chains.

| Parameter | Type | Description |
| --- | --- | --- |
| `scriptId` | `int` |  |

**Returns** `BuildingType?`

### classification

```
buildings.classification(building: BuildingType) -> int
```

BUILDING_CLASSIFICATION index: 0 fortification, 1 infrastructure, 2 military, 3 religious, 4 conversion, 5 guild, 6 other.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `int`

### coreBuilding

```
buildings.coreBuilding(forCastle: bool) -> BuildingType?
```

The core chain - the one whose level IS the settlement tier.

| Parameter | Type | Description |
| --- | --- | --- |
| `forCastle` | `bool` |  |

**Returns** `BuildingType?`

### count

```
buildings.count() -> int
```

How many building chains the database holds.

**Returns** `int`

### createChain

```
buildings.createChain(source: BuildingType, name: string) -> BuildingType?
```

Create a new chain as a full copy of an existing one, under a name of your own. Every level, capability, recruit pool and guard is duplicated, so editing the copy never touches the original. The chain is appended to the database - it counts, it resolves by name, it is buildable - and every settlement already on the map has its per-chain arrays grown to fit it.
⚠ NOT SAVED, and worse than the usual not-saved: nothing re-creates the chain before a loading save rebuilds its settlements, so any BUILDING of this chain is dropped on load with a log line. Re-create the chain and its buildings from your own state, and do not offer it to the player as an ordinary construction.

| Parameter | Type | Description |
| --- | --- | --- |
| `source` | `BuildingType` |  |
| `name` | `string` |  |

**Returns** `BuildingType?` — Nil when the name is taken or a guard in the source cannot be duplicated.

### defencesBuilding

```
buildings.defencesBuilding(forCastle: bool) -> BuildingType?
```

The chain that provides the settlement's walls.

| Parameter | Type | Description |
| --- | --- | --- |
| `forCastle` | `bool` |  |

**Returns** `BuildingType?`

### displayName

```
buildings.displayName(building: BuildingType) -> string
```

The chain's displayed name - the heading the building browser puts over the whole thread. Not the per-level name; that is levelText.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `string`

### guildBuilding

```
buildings.guildBuilding(guild: Guild) -> BuildingType?
```

The building chain this guild is built as.

| Parameter | Type | Description |
| --- | --- | --- |
| `guild` | `Guild` |  |

**Returns** `BuildingType?`

### guildByIndex

```
buildings.guildByIndex(index: int) -> Guild?
```

A guild by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Guild?`

### guildByName

```
buildings.guildByName(name: string) -> Guild?
```

A guild by internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |

**Returns** `Guild?`

### guildCount

```
buildings.guildCount() -> int
```

How many guilds the database holds. Always 0 on Rome.

**Returns** `int`

### guildName

```
buildings.guildName(guild: Guild) -> string
```

A guild's internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `guild` | `Guild` |  |

**Returns** `string`

### guildThreshold

```
buildings.guildThreshold(guild: Guild, level: int) -> int
```

Points needed for one guild level.

| Parameter | Type | Description |
| --- | --- | --- |
| `guild` | `Guild` |  |
| `level` | `int` | 0, 1 or 2. |

**Returns** `int`

### hiddenResourceCount

```
buildings.hiddenResourceCount() -> int
```

How many hidden resources the database declares - what `hidden_resource` build guards test against.

**Returns** `int`

### hiddenResourceName

```
buildings.hiddenResourceName(index: int) -> string
```

A hidden resource's name by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `string`

### isCore

```
buildings.isCore(building: BuildingType) -> bool
```

Is this the settlement's core chain?

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `bool`

### isDefences

```
buildings.isDefences(building: BuildingType) -> bool
```

Does this chain provide the settlement's defences?

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `bool`

### isFarm

```
buildings.isFarm(building: BuildingType) -> bool
```

Is this farmland?

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `bool`

### isHinterland

```
buildings.isHinterland(building: BuildingType) -> bool
```

Is this a hinterland (region-wide) chain rather than a settlement one?

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `bool`

### isNoDestroy

```
buildings.isNoDestroy(building: BuildingType) -> bool
```

Is demolition and dismantling forbidden for this chain (EDB `no_destroy`)?

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `bool`

### isPort

```
buildings.isPort(building: BuildingType) -> bool
```

Is this the port chain?

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `bool`

### isTemple

```
buildings.isTemple(building: BuildingType) -> bool
```

Is this a temple? Temples are mutually exclusive within a settlement.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `bool`

### level

```
buildings.level(building: BuildingType, index: int) -> BuildingLevel?
```

One level of a chain, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `index` | `int` |  |

**Returns** `BuildingLevel?`

### levelAvailableCastle

```
buildings.levelAvailableCastle(level: BuildingLevel) -> bool
```

May a castle build this level? Always true on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |

**Returns** `bool`

### levelAvailableCity

```
buildings.levelAvailableCity(level: BuildingLevel) -> bool
```

May a city build this level? Always true on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |

**Returns** `bool`

### levelAvailableToFaction

```
buildings.levelAvailableToFaction(level: BuildingLevel, factionType: int) -> bool
```

Can this faction build this particular level?

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `factionType` | `int` |  |

**Returns** `bool`

### levelBuildTime

```
buildings.levelBuildTime(level: BuildingLevel) -> int
```

Turns to build, which the engine calls construction points.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |

**Returns** `int`

### levelByName

```
buildings.levelByName(name: string) -> BuildingLevel?
```

A level by its internal name - what levelName returns, e.g. "large_stone_wall". Searches every chain.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |

**Returns** `BuildingLevel?` — Null when no level has that name.

### levelCapabilities

```
buildings.levelCapabilities(level: BuildingLevel, settlement: Settlement) -> table
```

The localised lines the building info scroll lists for this level in this settlement, worked out exactly as the scroll does: { provides = [string], trains = [{ text, unitType, experience }], recruits = [string], maintenance = [string], inactive = [string] }. A trains line's unitType is the unit its right-click opens, null for a text-only line; experience is the experience it trains at. All five lists are empty when the level or the settlement does not resolve.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `settlement` | `Settlement` |  |

**Returns** `table`

### levelCost

```
buildings.levelCost(level: BuildingLevel) -> int
```

Construction cost in denarii.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |

**Returns** `int`

### levelCount

```
buildings.levelCount(building: BuildingType) -> int
```

How many levels the chain has. Not changeable at runtime - resizing the level array dangles every live building that points into it.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `int`

### levelDefaultImage

```
buildings.levelDefaultImage(level: BuildingLevel, kind: int) -> string
```

A level's culture-independent fallback image path.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `kind` | `int` |  |

**Returns** `string`

### levelImage

```
buildings.levelImage(level: BuildingLevel, cultureType: int, kind: int) -> string
```

A level's image path for one CULTURE, falling back to the default.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `cultureType` | `int` |  |
| `kind` | `int` | 0 card, 1 constructed, 2 under construction. |

**Returns** `string`

### levelIndex

```
buildings.levelIndex(level: BuildingLevel) -> int
```

A level's position in its chain, or -1.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |

**Returns** `int`

### levelMinSettlement

```
buildings.levelMinSettlement(level: BuildingLevel) -> int
```

Smallest settlement tier that may build this level.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |

**Returns** `int`

### levelName

```
buildings.levelName(level: BuildingLevel) -> string
```

A level's internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |

**Returns** `string`

### levelOwner

```
buildings.levelOwner(level: BuildingLevel) -> BuildingType?
```

The chain a level belongs to.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |

**Returns** `BuildingType?`

### levelRequirements

```
buildings.levelRequirements(level: BuildingLevel, settlement: Settlement) -> string
```

The "Requires" text the building info scroll shows for this level in the building browser: the level's build guard put into words against this settlement and its owner. Empty when the level has no guard, or the guard has nothing to say.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `settlement` | `Settlement` |  |

**Returns** `string`

### levelSettlementType

```
buildings.levelSettlementType(level: BuildingLevel) -> int
```

Positive city-only, negative castle-only, 0 both. Always 0 on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |

**Returns** `int`

### levelText

```
buildings.levelText(level: BuildingLevel, factionType: int, kind: int) -> string
```

A level's displayed text for one faction, after the faction -> culture -> generic fallback.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `factionType` | `int` |  |
| `kind` | `int` | 0 name, 1 description, 2 short description. |

**Returns** `string`

### name

```
buildings.name(building: BuildingType) -> string
```

A chain's internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `string`

### pluginCount

```
buildings.pluginCount(building: BuildingType) -> int
```

How many plugins the chain has. Plugins are read-only everywhere - the engine's plugin path is half-retired.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `int`

### pluginLevelCount

```
buildings.pluginLevelCount(building: BuildingType, plugin: int) -> int
```

How many levels a plugin has.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `plugin` | `int` |  |

**Returns** `int`

### pluginName

```
buildings.pluginName(building: BuildingType, plugin: int) -> string
```

A plugin's name.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `plugin` | `int` |  |

**Returns** `string`

### portBuilding

```
buildings.portBuilding(forCastle: bool) -> BuildingType?
```

The chain the engine treats as the port. Rome has one and returns it either way.

| Parameter | Type | Description |
| --- | --- | --- |
| `forCastle` | `bool` |  |

**Returns** `BuildingType?`

### recruitPool

```
buildings.recruitPool(level: BuildingLevel, index: int) -> BuildingRecruitPool?
```

One line of the recruitment list (chain 1), presented as a pool. Check its category: the same list also holds agents, limits and ancillaries.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `index` | `int` |  |

**Returns** `BuildingRecruitPool?`

### religion

```
buildings.religion(building: BuildingType) -> int
```

The building's religion handle, -1 for none. Always -1 on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |

**Returns** `int`

### removeCapability

```
buildings.removeCapability(level: BuildingLevel, chain: int, index: int) -> bool
```

Remove one capability line. The node and its guard are freed, the count drops and every later line shifts down one.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `chain` | `int` |  |
| `index` | `int` |  |

**Returns** `bool`

### removeRecruitPool

```
buildings.removeRecruitPool(level: BuildingLevel, index: int) -> bool
```

Remove one recruitment line. Same semantics as removeCapability.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `index` | `int` |  |

**Returns** `bool`

### setCapabilityBase

```
buildings.setCapabilityBase(node: BuildingCapability, value: float) -> bool
```

Set the base value.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |
| `value` | `float` |  |

**Returns** `bool`

### setCapabilityBonus

```
buildings.setCapabilityBonus(node: BuildingCapability, value: float) -> bool
```

Set the additive bonus.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |
| `value` | `float` |  |

**Returns** `bool`

### setCapabilityCategory

```
buildings.setCapabilityCategory(node: BuildingCapability, category: int) -> bool
```

Reinterpret the line as another category. Does NOT convert it - the payload is left as it was.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |
| `category` | `int` |  |

**Returns** `bool`

### setCapabilityDisplayRef

```
buildings.setCapabilityDisplayRef(node: BuildingCapability, ref: int) -> bool
```

Set the line's UI display control; -2 hides it from the building browser without changing what it does.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |
| `ref` | `int` |  |

**Returns** `bool`

### setCapabilityInitialUnits

```
buildings.setCapabilityInitialUnits(node: BuildingCapability, value: float) -> bool
```

Set the pool's starting size. Refused on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |
| `value` | `float` |  |

**Returns** `bool`

### setCapabilityMaxUnits

```
buildings.setCapabilityMaxUnits(node: BuildingCapability, value: float) -> bool
```

Set the pool cap. Lowering it does not drain a banked surplus. Refused on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |
| `value` | `float` |  |

**Returns** `bool`

### setCapabilityPayload

```
buildings.setCapabilityPayload(node: BuildingCapability, payload: int) -> bool
```

Set the line's subject.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |
| `payload` | `int` |  |

**Returns** `bool`

### setCapabilityReplenishment

```
buildings.setCapabilityReplenishment(node: BuildingCapability, value: float) -> bool
```

Set the pool's replenishment. Does not retroactively adjust an already-banked surplus. Refused on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |
| `value` | `float` |  |

**Returns** `bool`

### setCapabilityRetrainOnly

```
buildings.setCapabilityRetrainOnly(node: BuildingCapability, value: bool) -> bool
```

Make the pool retrain-only, or not.

| Parameter | Type | Description |
| --- | --- | --- |
| `node` | `BuildingCapability` |  |
| `value` | `bool` |  |

**Returns** `bool`

### setClassification

```
buildings.setClassification(building: BuildingType, classification: int) -> bool
```

Set the classification. Out of range is refused.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `classification` | `int` |  |

**Returns** `bool`

### setCore

```
buildings.setCore(building: BuildingType, value: bool) -> bool
```

Mark or unmark the chain as the settlement core.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `value` | `bool` |  |

**Returns** `bool`

### setDefences

```
buildings.setDefences(building: BuildingType, value: bool) -> bool
```

Mark or unmark the chain as the defences building.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `value` | `bool` |  |

**Returns** `bool`

### setDisplayName

```
buildings.setDisplayName(building: BuildingType, text: string) -> bool
```

Set the chain's displayed name. The override survives later edits to the building; an already-open scroll keeps its old text until it re-initialises.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `text` | `string` |  |

**Returns** `bool`

### setFarm

```
buildings.setFarm(building: BuildingType, value: bool) -> bool
```

Mark or unmark the chain as farmland.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `value` | `bool` |  |

**Returns** `bool`

### setGuildBuilding

```
buildings.setGuildBuilding(guild: Guild, building: BuildingType) -> bool
```

Point the guild at a different building chain.

| Parameter | Type | Description |
| --- | --- | --- |
| `guild` | `Guild` |  |
| `building` | `BuildingType` |  |

**Returns** `bool`

### setGuildName

```
buildings.setGuildName(guild: Guild, name: string) -> bool
```

Rename a guild. There is no name index to rebuild - lookups are a linear scan.

| Parameter | Type | Description |
| --- | --- | --- |
| `guild` | `Guild` |  |
| `name` | `string` |  |

**Returns** `bool`

### setGuildThreshold

```
buildings.setGuildThreshold(guild: Guild, level: int, threshold: int) -> bool
```

Set the points needed for one guild level. Takes effect on the next evaluation.

| Parameter | Type | Description |
| --- | --- | --- |
| `guild` | `Guild` |  |
| `level` | `int` |  |
| `threshold` | `int` |  |

**Returns** `bool`

### setHinterland

```
buildings.setHinterland(building: BuildingType, value: bool) -> bool
```

Mark or unmark the chain as a hinterland building.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `value` | `bool` |  |

**Returns** `bool`

### setLevelBuildTime

```
buildings.setLevelBuildTime(level: BuildingLevel, turns: int) -> bool
```

Set the build time. Same queued-item caveat as the cost.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `turns` | `int` |  |

**Returns** `bool`

### setLevelCost

```
buildings.setLevelCost(level: BuildingLevel, cost: int) -> bool
```

Set the construction cost. Anything ALREADY in a construction queue keeps the price it was charged - that is banked game state and refunds pay out against it.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `cost` | `int` |  |

**Returns** `bool`

### setLevelDefaultImage

```
buildings.setLevelDefaultImage(level: BuildingLevel, kind: int, path: string) -> bool
```

Override the culture-independent fallback image path.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `kind` | `int` |  |
| `path` | `string` |  |

**Returns** `bool`

### setLevelImage

```
buildings.setLevelImage(level: BuildingLevel, cultureType: int, kind: int, path: string) -> bool
```

Override a level's image path for one culture. ⚠ A texture already loaded under the old path stays on screen until the owning scroll re-initialises - the card texture manager has no eviction call the data layer may use.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `cultureType` | `int` |  |
| `kind` | `int` |  |
| `path` | `string` |  |

**Returns** `bool`

### setLevelMinSettlement

```
buildings.setLevelMinSettlement(level: BuildingLevel, settlementLevel: int) -> bool
```

Set the minimum settlement tier.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `settlementLevel` | `int` |  |

**Returns** `bool`

### setLevelName

```
buildings.setLevelName(level: BuildingLevel, name: string) -> bool
```

Rename a level. Same re-resolution as renaming a chain.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `name` | `string` |  |

**Returns** `bool`

### setLevelSettlementType

```
buildings.setLevelSettlementType(level: BuildingLevel, settlementType: int) -> bool
```

Set city/castle restriction. Refused on Rome, which has no such split.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `settlementType` | `int` |  |

**Returns** `bool`

### setLevelText

```
buildings.setLevelText(level: BuildingLevel, factionType: int, kind: int, text: string) -> bool
```

Override a level's displayed text for one faction, or for every faction with a negative factionType. The override is kept by the engine and re-applied whenever the string table is re-resolved, so a later edit to the building does not revert it. An already-open scroll keeps its old text.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `BuildingLevel` |  |
| `factionType` | `int` | Negative for every faction. |
| `kind` | `int` |  |
| `text` | `string` |  |

**Returns** `bool`

### setName

```
buildings.setName(building: BuildingType, name: string) -> bool
```

Rename a chain. The OLD name stops resolving immediately, including for anything that looks buildings up by name, and everything name-derived (the display strings, all three image paths) is re-resolved against the new one.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `name` | `string` |  |

**Returns** `bool`

### setNoDestroy

```
buildings.setNoDestroy(building: BuildingType, value: bool) -> bool
```

Forbid or allow demolition and dismantling for this chain.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `value` | `bool` |  |

**Returns** `bool`

### setPort

```
buildings.setPort(building: BuildingType, value: bool) -> bool
```

Mark or unmark the chain as the port.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `value` | `bool` |  |

**Returns** `bool`

### setReligion

```
buildings.setReligion(building: BuildingType, religion: int) -> bool
```

Set the building's religion handle; -1 for none. Refused on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `religion` | `int` |  |

**Returns** `bool`

### setTemple

```
buildings.setTemple(building: BuildingType, value: bool) -> bool
```

Mark or unmark the chain as a temple.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingType` |  |
| `value` | `bool` |  |

**Returns** `bool`
