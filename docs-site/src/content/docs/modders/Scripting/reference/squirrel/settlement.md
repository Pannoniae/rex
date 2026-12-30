---
title: "Settlement"
description: "A settlement - a city, a town or a castle."
slug: modders/scripting/reference/squirrel/settlement
titleCaseHeadings: false
---

A settlement - a city, a town or a castle. Held as a generation-counted handle, so a reference to one that has since been razed reads as null.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiProductionController` | `RegionProductionAi?`<br />read-only | The AI's production slot for this settlement's region, under its owner. Read-only: the slot is addressed by (faction, region), not held as a pointer. |
| `army` | `Army?`<br />read/write | The garrison stack. Writing installs an existing stack as the garrison: every named general and travelling character walks onto this tile first, then the engine's install_new_garrison attaches the stack, picks the governor and turns the rest into visitors. Refused for a navy, for a settlement that already has a garrison, for an army of another faction (that is a capture - use changeOwner), for an army already garrisoning somewhere else, and when there is not room for the units or the agents. |
| `bannerSymbol` | `string`<br />read/write | The banner symbol this settlement's GARRISON flies, named as it was registered with game.models.addBanner, or "" for the faction's own. An empty settlement draws the culture symbol instead and shows no banner at all, so nothing appears until a unit is inside. Saved. |
| `bannerX` | `float`<br />read/write | Cosmetic strat position, x. |
| `bannerY` | `float`<br />read/write | Cosmetic strat position, y. |
| `bannerZ` | `float`<br />read/write | Cosmetic strat position, height. |
| `baseFertility` | `int`<br />read/write | The region's base farming rating as this settlement sees it. Recomputed at the start of a round. |
| `buildingCount` | `int`<br />read-only | How many buildings the settlement has. |
| `cardPath` | `string`<br />read-only | The settlement's picture: the city or castle card for its level and its owner's culture, the one the settlements list shows. A texture path; empty when the settlement has none. |
| `characterCount` | `int`<br />read-only | How many characters are inside, majors included. |
| `constructionQueueCount` | `int`<br />read-only | How many items are in the construction queue. |
| `constructionQueueMax` | `int`<br />read-only | The most items the construction queue takes: the campaign's limit, which descr_ex and the army size set. The queue is full when constructionQueueCount reaches it. |
| `displayName` | `string`<br />read/write | The name shown to the player. |
| `fortificationLevel` | `int`<br />read-only | The current wall tier. |
| `foundingConversionRate` | `float`<br />read/write | Conversion rate towards the founding faith. Medieval II only. |
| `fowVisible` | `bool`<br />read-only | Whether the local player has discovered this settlement under fog of war. |
| `games` | `bool`<br />read-only | Whether the settlement is currently running games. Medieval II only. |
| `gatesOpen` | `bool`<br />read/write | Whether the gates are open for the next battle. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `governor` | `Character?`<br />read/write | The governing character. Writing appoints; writing null makes the current one leave the post. |
| `governorYearsInPost` | `int`<br />read/write | Consecutive years the governor has held the post. |
| `harvestSuccess` | `int`<br />read/write | Last turn's harvest status, 0 poor .. 3 excellent. A turn-boundary snapshot; the live harvest is a world-wide roll, so this is the only harvest a script can move. Medieval II only. |
| `hasPort` | `bool`<br />read-only | Whether it has a port. |
| `holdoutTurns` | `int`<br />read-only | Nominal holdout, recomputed from settlement level, walls, governor piety, plague and food_reserves unless holdoutTurnsOverride is set (M2). Read-only. |
| `holdoutTurnsOverride` (M2EX only) | `int`<br />read/write | Nominal holdout for future sieges and the native pre-siege display. -1 uses the engine formula; 1..1000 overrides it. Does not change an active siege. Transient: reapply on load. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `initialSiegeDuration` (M2EX only) | `int`<br />read/write | Total duration of the active siege, including elapsed turns. Writable only during a siege: 1..1000 and greater than elapsed turns. Existing save field; does not change the elapsed clock or surrender flag. |
| `isCapital` | `bool`<br />read/write | Whether this is the owner's capital. Writing true moves the capital here; writing false is refused. |
| `isCastle` | `bool`<br />read/write | Whether this is a castle. Writing runs the real city/castle conversion. Medieval II only. (The Lua row reports 0/1 instead, for EOP parity; this api keeps the boolean.) |
| `isMinorSettlement` | `bool`<br />read-only | Whether this is a SECONDARY settlement - one standing in a region whose main settlement is somebody else. Derived from the region's binding, so it can never disagree with what the region points at. Read-only: the role is the region's binding, not a flag here, and moving it means moving region ownership and the region's resources, trade links and listeners with it. Found a secondary directly with Faction.foundSettlement instead. |
| `lastGovernor` | `Character?`<br />read/write | Last year's governor. |
| `lastHordeFactionId` | `int`<br />read/write | Faction id of the last horde that resettled here. |
| `level` | `int`<br />read/write | 0 village .. 5 huge city. Writing upwards runs the real upgrade per tier; downwards is refused. |
| `levelName` | `string`<br />read-only | The level's name as the player sees it, in the game's language: "Large Town", or in Medieval II a castle's ("Fortress"). The line the native campaign HUD shows above the name. UTF-8. |
| `name` | `string`<br />read/write | The internal descr_strat label. Writing renames it in place - everything that resolves the old name stops working, and it is logged loudly. |
| `owner` | `Faction`<br />read/write | The owning faction. Writing hands the settlement over through the real capture path, which evacuates the garrison and fires the capture triggers. |
| `ownerConversionRate` | `float`<br />read/write | Conversion rate towards the owner's faith. Medieval II only. |
| `plagueBaseDuration` (M2EX only) | `int`<br />read/write | Base epidemic duration in turns. |
| `plagueBaseMortality` (M2EX only) | `int`<br />read/write | Base civilian mortality percent per turn. |
| `plagued` | `bool`<br />read/write | Whether the plague is here. Writing sets the state; it does not roll the spread. |
| `plagueDeaths` | `int`<br />read/write | Civilians the plague has killed here. |
| `plagueRemainingTurns` (M2EX only) | `int`<br />read-only | Remaining turns including current EDB modifiers. |
| `plagueTurns` | `int`<br />read/write | Turns the plague has been here. |
| `planFactionId` | `int`<br />read/write | The faction whose town plan, fortification models and card art this settlement wears. Writable to the settlement's OWN owner, which runs the engine's culture conversion - models, fog-of-war object and strat terrain all re-stamped. A third faction is refused. |
| `population` | `int`<br />read/write | The population. Writing clamps to the level minimum and posts the change to the faction score. |
| `populationAtSiegeStart` | `int`<br />read/write | The population when the siege began. |
| `populationBase` | `int`<br />read-only | The base population the mechanics reckon this settlement's CURRENT level from. A property of the level (and on Medieval II of whether this is a castle), not a per-turn number - it changes only when the settlement upgrades. |
| `populationMax` | `int`<br />read-only | A SOFT cap, not a ceiling, and the name is the engine's rather than a promise. The engine uses it two ways: the "is this settlement at maximum" test compares the population against this value, but the turn update clamps the population to THREE TIMES it - so a thriving settlement sits above its own "maximum" for most of a campaign. Treat it as the point growth is meant to stop being rewarded, not as the largest population possible. |
| `populationMin` | `int`<br />read-only | The lowest population this settlement's CURRENT level is allowed to fall to. This one IS a hard floor - the turn update clamps to it, and so does writing population. |
| `populationUpgradeThreshold` | `int`<br />read-only | The population this settlement's CURRENT level has to reach before it can upgrade to the next one. With population and populationBase this is the whole upgrade progress bar. |
| `port` | `Port?`<br />read/write | The settlement's port. Writing attaches it (null detaches); refused for a port another settlement already owns. |
| `portAdmiral` | `Character?`<br />read/write | The admiral commanding the settlement's navy. |
| `previousOwnerId` | `int`<br />read/write | Faction id of the previous owner, or -1 when it has never changed hands. Writing rewrites the record only - changeOwner performs a real handover and sets this along the way. |
| `publicHealth` | `int`<br />read-only | Not a separate value any more; reads 100. Health is a public-order and growth pip, computed from buildings. |
| `publicOrderLastTurn` | `int`<br />read/write | Last turn's public order. A turn-boundary snapshot; a write holds until the next end of round overwrites it. |
| `races` | `bool`<br />read-only | Whether the settlement is currently running races. Medieval II only. |
| `readyToSurrender` | `bool`<br />read/write | Whether it will give up if the siege continues. |
| `rebelEntry` | `RebelFaction?`<br />read/write | The descr_rebel_factions entry a rebel-held settlement carries - its localised name (rebels.displayName) is the "(Brigands)" the map labels show. Null when not rebel-held. Distinct from subFactionId, which the setter leaves alone. |
| `rebelFactionChance` | `int`<br />read/write | The settlement's rebelliousness. |
| `recruitCapabilityCount` | `int`<br />read-only | How many pooled-unit recruitment capabilities are active here. Medieval II only. |
| `recruitmentQueueCount` | `int`<br />read-only | How many items are in the recruitment queue. |
| `recruitmentQueueMax` | `int`<br />read-only | The most items each recruitment queue takes - the land queue and the ships' queue each hold this many, while recruitmentQueueCount counts both. The campaign's limit, which descr_ex and the army size set. |
| `recruitPoolCount` | `int`<br />read/write | How many pooled-unit entries are banked here. Writable to 0 only, which empties the pools the way a capture does - a pool entry is keyed by unit type, so adding one goes through setRecruitmentPool. Medieval II only. |
| `recruitPoolFrozen` | `bool`<br />read/write | Stops the recruitment pools replenishing. Medieval II only. |
| `regionId` | `int`<br />read-only | The region this settlement sits in. Immutable. |
| `remappedFactionId` | `int`<br />read-only | The faction this settlement is shown as: for a rebel-held settlement the faction its rebels stand for, which picks its religion side and its building names and art; otherwise the owner. Not planFactionId, which is whose town plan and card art it wears, and not subFactionId, which is a descr_rebel_factions index, not a faction. |
| `resourceCount` | `int`<br />read-only | How many trade resources the settlement collects. |
| `rioting` | `bool`<br />read/write | Whether the settlement is rioting. EOP exposes the same flag as `isProvokedRebellion`. Writing moves the flag only - no damage, no message, no trigger - and the engine recomputes it from public order each round. |
| `salliedOut` | `bool`<br />read/write | Whether the garrison has already sallied this turn. |
| `scriptRebel` | `int`<br />read/write | Non-zero schedules a scripted rebellion; zero withdraws the request. The engine clears the flag itself when the revolt fires. |
| `siegeAttritionMultiplier` (M2EX only) | `float`<br />read/write | Scale the native per-turn siege garrison casualty percentage, 0..1. Zero disables it, 1 is native. Does not disable surrender, combat or other losses. Transient: reapply on load. |
| `siegeCasualties` | `int`<br />read/write | Civilians lost to the current siege. |
| `siegeCount` | `int`<br />read-only | How many armies are besieging this settlement. |
| `siegeDuration` | `int`<br />read/write | Turns the current siege has lasted. |
| `siegeTurnsRemaining` | `int`<br />read-only | Turns until the garrison surrenders - the counter the game prints, not a fresh recalculation. |
| `spentOnConstruction` | `int`<br />read/write | Denarii spent on construction so far this turn. A this-turn accumulator, reset at the turn boundary; negatives are refused. |
| `spentOnRecruitment` | `int`<br />read/write | Denarii spent on recruitment so far this turn. As above. |
| `spentOnTraining` | `int`<br />read/write | Denarii spent on training so far this turn. As above. |
| `subFactionId` | `int`<br />read-only | The descr_rebel_factions index this settlement revolts to, or -1 when it has none. |
| `takenByCrusade` | `Crusade?`<br />read/write | The crusade that took this settlement, or null. A settlement taken by a jihad reads null. Writable: the swap moves the residence's listener registration with it, and null clears the flag the way the crusade ending does. Medieval II only. |
| `taxLevel` | `int`<br />read/write | 0 low, 1 normal, 2 high, 3 extortionate. Writing re-runs the mechanics. |
| `tileX` | `int`<br />read-only | The settlement's strat-map tile x. Immutable at runtime: a move has to be one atomic call, and nothing re-stamps the road terminus, rally point, area of influence and region binding along with the tile. |
| `tileY` | `int`<br />read-only | The settlement's strat-map tile y. |
| `tradeBlocked` | `bool`<br />read/write | Whether trade income is blocked. |
| `tradedFromId` | `int`<br />read/write | Faction id this settlement was traded from, or -1 when taken by force. |
| `turmoil` | `int`<br />read/write | Extra turns of unrest - the add_settlement_turmoil counter. Medieval II only. |
| `turnsOwned` | `int`<br />read/write | Turns the current owner has held it. |
| `turnsSinceRebellion` | `int`<br />read/write | Turns since this settlement last revolted. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `yearFounded` | `int`<br />read/write | The year it was founded. |

## Methods

### agentCapability

```
Settlement.agentCapability(agentType: int) -> table?
```

The recruitment capability for one agent type as {value, bonus}.

| Parameter | Type | Description |
| --- | --- | --- |
| `agentType` | `int` |  |

**Returns** `table?`

### agentLimit

```
Settlement.agentLimit(agentType: int) -> table?
```

The agent LIMIT capability for one agent type - the real limit, not the recruitment capability. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `agentType` | `int` |  |

**Returns** `table?`

### agentsInQueue

```
Settlement.agentsInQueue(agentType: int) -> int
```

How many agents of one type are in the recruitment queue. Counted from the queue, so it cannot drift from it.

| Parameter | Type | Description |
| --- | --- | --- |
| `agentType` | `int` | 0 spy, 1 assassin, 2 diplomat, 3 admiral, 4 merchant, 5 priest. |

**Returns** `int`

### building

```
Settlement.building(index: int) -> Building?
```

A building by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. buildingCount-1. |

**Returns** `Building?`

### buildingOfChain

```
Settlement.buildingOfChain(chainName: string) -> Building?
```

The settlement's building of a chain, or null.

| Parameter | Type | Description |
| --- | --- | --- |
| `chainName` | `string` | e.g. "hinterland_roads". |

**Returns** `Building?`

### canConstruct

```
Settlement.canConstruct(buildingType: BuildingType, level: int) -> bool
```

Whether this settlement satisfies a building level's build guard - the condition block, not affordability.

| Parameter | Type | Description |
| --- | --- | --- |
| `buildingType` | `BuildingType` |  |
| `level` | `int` |  |

**Returns** `bool`

### capability

```
Settlement.capability(capabilityType: int) -> table?
```

One of the settlement's capability values as {value, bonus}.

| Parameter | Type | Description |
| --- | --- | --- |
| `capabilityType` | `int` |  |

**Returns** `table?`

### changeOwner

```
Settlement.changeOwner(faction: Faction, convertGarrison: bool) -> bool
```

Hand the settlement to another faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` |  |
| `convertGarrison` | `bool` | accepted; the garrison is evacuated either way. |

**Returns** `bool`

### character

```
Settlement.character(index: int) -> Character?
```

A character inside the settlement, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. characterCount-1. |

**Returns** `Character?`

### constructionOption

```
Settlement.constructionOption(index: int) -> table?
```

One available construction item as a table, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. constructionOptions().count-1. |

**Returns** `table?`

### constructionOptions

```
Settlement.constructionOptions() -> table?
```

A summary of what could be started right now - new buildings, and the built ones' upgrades and repairs, as the settlement panel lists them: count, totalCost, totalTime.

**Returns** `table?`

### createBuilding

```
Settlement.createBuilding(levelName: string) -> Building?
```

Create a building at an export_descr_buildings level, complete, right now. Refused when the settlement already has one of that chain.

| Parameter | Type | Description |
| --- | --- | --- |
| `levelName` | `string` |  |

**Returns** `Building?`

### createGarrisonArmy

```
Settlement.createGarrisonArmy() -> Army?
```

Create the garrison stack for an empty settlement, or hand back the existing one.

**Returns** `Army?`

### createPort

```
Settlement.createPort(x: int, y: int, recalculate: bool) -> bool
```

Give the settlement a port. The coordinates are accepted and ignored - the engine picks the coastal tile from the settlement's own region.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | ignored. |
| `y` | `int` | ignored. |
| `recalculate` | `bool` | re-run the settlement's economy afterwards. |

**Returns** `bool`

### destroyBuilding

```
Settlement.destroyBuilding(chainName: string, refundMoney: bool) -> bool
```

Destroy the settlement's building of a chain.

| Parameter | Type | Description |
| --- | --- | --- |
| `chainName` | `string` |  |
| `refundMoney` | `bool` |  |

**Returns** `bool`

### getBuildingUpkeep

```
Settlement.getBuildingUpkeep() -> int
```

Current building maintenance per turn. Medieval II only; 0 on Rome.

**Returns** `int`

### getGuildResourceAvailable

```
Settlement.getGuildResourceAvailable(guildId: int) -> int
```

Standing with one guild, less outstanding guild offers. Medieval II only; 0 on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `guildId` | `int` |  |

**Returns** `int`

### getGuildResourceCost

```
Settlement.getGuildResourceCost(guildId: int, level: int, resourceId: int) -> int
```

What a guild building level costs in standing with one guild. Medieval II only; -1 on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `guildId` | `int` | Whose building. |
| `level` | `int` | Building level, 0-based. |
| `resourceId` | `int` | The guild whose standing is spent. |

**Returns** `int` — 0 when that guild is not part of the cost, -1 on invalid input.

### guildStanding

```
Settlement.guildStanding(guildId: int) -> int
```

Standing points with one guild. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `guildId` | `int` |  |

**Returns** `int`

### hasBuildingLevel

```
Settlement.hasBuildingLevel(levelName: string, exact: bool) -> bool
```

Whether the settlement has a building at (or above) a named level.

| Parameter | Type | Description |
| --- | --- | --- |
| `levelName` | `string` |  |
| `exact` | `bool` | true = exactly that level. |

**Returns** `bool`

### infoVisibleTo

```
Settlement.infoVisibleTo(faction: Faction, category: int) -> bool
```

Whether `faction` may see a category of this settlement's info under the spying rules (owner sees all). `category` is an Enum.SpyInfo value.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` |  |
| `category` | `int` | An Enum.SpyInfo value. |

**Returns** `bool`

### isValid

```
Settlement.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### queueConstructionOption

```
Settlement.queueConstructionOption(index: int) -> bool
```

Put an available construction item in the queue and pay for it.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `bool`

### queuedConstruction

```
Settlement.queuedConstruction(index: int) -> table?
```

An item in the construction queue as a table, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. constructionQueueCount-1. |

**Returns** `table?`

### queuedRecruitment

```
Settlement.queuedRecruitment(index: int) -> table?
```

An item in the recruitment queue as a table, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. recruitmentQueueCount-1. |

**Returns** `table?`

### queueRecruitmentOption

```
Settlement.queueRecruitmentOption(index: int) -> bool
```

Put an available recruitment item in the queue and pay for it.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `bool`

### recruitCapability

```
Settlement.recruitCapability(index: int) -> table?
```

One pooled-unit recruitment capability - the recruit_pool line - as a table. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `table?`

### recruitmentOption

```
Settlement.recruitmentOption(index: int) -> table?
```

One available recruitment item as a table, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `table?`

### recruitmentOptions

```
Settlement.recruitmentOptions() -> table?
```

A summary of what could be recruited right now.

**Returns** `table?`

### recruitPool

```
Settlement.recruitPool(index: int) -> table?
```

One banked pool entry as a table. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. recruitPoolCount-1. |

**Returns** `table?`

### refreshInfoVisibleTo

```
Settlement.refreshInfoVisibleTo(faction: Faction) -> bool
```

Works out what `faction` knows of this settlement this turn from its spies, generals, settlements and watchtowers in sight, as opening the game's settlement scroll does. Call it once when the settlement is shown, not every frame.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` | the viewing faction. |

**Returns** `bool` — true when something of `faction`'s has the settlement in sight; false for its owner.

### religion

```
Settlement.religion(religionId: int) -> float?
```

The share of the population following one religion, 0.0 to 1.0. Medieval II reads the region's histogram; Rome reads the settlement's belief profile.

| Parameter | Type | Description |
| --- | --- | --- |
| `religionId` | `int` |  |

**Returns** `float?`

### removeQueuedConstruction

```
Settlement.removeQueuedConstruction(index: int) -> bool
```

Drop a queued construction item. Indexes the QUEUE - the same index queuedConstruction reads - not the options list.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. constructionQueueCount-1. |

**Returns** `bool` — False when the index is out of range.

### removeQueuedRecruitment

```
Settlement.removeQueuedRecruitment(index: int, returnToGarrison: bool) -> bool
```

Drop a queued recruitment item. Indexes the QUEUE, like queuedRecruitment. returnToGarrison defaults true, which is what the game's own cancel does: a part-trained unit goes back to the garrison rather than the money being lost.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. recruitmentQueueCount-1. |
| `returnToGarrison` | `bool` | Default true. |

**Returns** `bool` — False when the index is out of range.

### resource

```
Settlement.resource(index: int) -> MapResource?
```

A trade resource by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. resourceCount-1. |

**Returns** `MapResource?` — null when out of range.

### select

```
Settlement.select() -> bool
```

Select this settlement on the strat map, as clicking it would - without the click path's hooks or voice-over. Only the player's own can be selected; anyone else's is refused.

**Returns** `bool` — True if it was selected.

### setAgentsInQueue

```
Settlement.setAgentsInQueue(agentType: int, count: int) -> bool
```

Cancel queued agents of one type down to a count. Newest first, each refunded through the queue's own removal path. Raising the count is refused - queueing an agent needs a properly costed recruitment item, so take one from the recruitment options list instead.

| Parameter | Type | Description |
| --- | --- | --- |
| `agentType` | `int` | 0 spy, 1 assassin, 2 diplomat, 3 admiral, 4 merchant, 5 priest. |
| `count` | `int` | no higher than the number already queued. |

**Returns** `bool` — false when the write was refused.

### setConstructionOption

```
Settlement.setConstructionOption(index: int, field: int, value: int) -> bool
```

The same, on an item in the available-options list. A write here is carried into the queue by a later queueConstructionOption on the same index - the snapshot entry is copied as it stands.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `field` | `int` | a ConstructionItemField value. |
| `value` | `int` |  |

**Returns** `bool`

### setGuildStanding

```
Settlement.setGuildStanding(guildId: int, standing: int) -> bool
```

Set (not add) standing with one guild.

| Parameter | Type | Description |
| --- | --- | --- |
| `guildId` | `int` |  |
| `standing` | `int` |  |

**Returns** `bool`

### setQueuedConstruction

```
Settlement.setQueuedConstruction(index: int, field: int, value: int) -> bool
```

Write one field of a queued construction item. The four progress fields are performed - 7 (buildTurnsPassed), 8 (buildTurnsRemaining), 9 (percentBuilt) and 10 (frozen), all three of the first three moving the same construction-point counter. Fields 0-6, which say WHAT is being built, are logged functional refusals: the engine derives the references, the type, the levels and the cost together from the target, and re-deriving them on an item that has already been paid for cannot be refunded on both ports.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. constructionQueueCount-1. |
| `field` | `int` | a ConstructionItemField value. |
| `value` | `int` |  |

**Returns** `bool` — whether the write happened.

### setQueuedRecruitment

```
Settlement.setQueuedRecruitment(index: int, field: int, value: int) -> bool
```

Write one field of a queued recruitment item. Performed here: 5 (experience), 6 (armourUpgrade), 7 (weaponUpgrade), 10 (recruitTime), 11 (turnsTrained) and 14 (frozen). Fields 8 (soldierCount), 9 (cost) and 12 (turnNumber) are refused on a QUEUED item because it has already been charged - set them through setRecruitmentOption and queue that. Fields 0-4 and 13, which say WHAT is recruited, are refused outright: the type, the unit and the price are built together.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. recruitmentQueueCount-1. |
| `field` | `int` | a RecruitmentItemField value. |
| `value` | `int` |  |

**Returns** `bool` — whether the write happened.

### setRecruitmentOption

```
Settlement.setRecruitmentOption(index: int, field: int, value: int) -> bool
```

The same, on an item in the available-options list, where nothing has been paid for yet - so 8 (soldierCount), 9 (cost) and 12 (turnNumber) work here as well. This is how a script recruits a unit at a different experience level, a different price or a different head count: write the option, then queueRecruitmentOption the same index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `field` | `int` | a RecruitmentItemField value. |
| `value` | `int` |  |

**Returns** `bool`

### setRecruitPool

```
Settlement.setRecruitPool(unitTypeIndex: int, available: float) -> bool
```

Set a pooled unit's banked amount. Keyed by unit-db index, not by pool slot - the slot list compacts whenever a pool empties. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `unitTypeIndex` | `int` |  |
| `available` | `float` |  |

**Returns** `bool`

### setReligion

```
Settlement.setReligion(religionId: int, value: float) -> bool
```

Set one religion's share and rescale the rest so the histogram still sums to 1. Both ports: the write lands on the REGION's histogram, which is the durable state the settlement's own numbers are derived from. In Rome the settlement's derived copy is stepped toward it over a turn rather than snapped to it.

| Parameter | Type | Description |
| --- | --- | --- |
| `religionId` | `int` |  |
| `value` | `float` | 0.0 to 1.0. |

**Returns** `bool`

### siege

```
Settlement.siege(index: int) -> Army?
```

A besieging stack by index, 0-based. The siege's own numbers live on the army - see Army.siegeTurns and friends.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. siegeCount-1. |

**Returns** `Army?` — null when out of range.

### stats

```
Settlement.stats(withChange: bool, option: int) -> table?
```

This turn's growth, order and money breakdown as a table of 60 numbers. Six of them are TOTALS and most of the rest are the components behind them (population and majorityReligionId are neither). populationGrowth is the percentage the popGrowth* pips feed and publicOrder is the figure the order* pips feed; on the money side totalIncome covers farms, trade, taxes, mining, buildings and admin, totalExpenditure covers wages, upkeep, corruption, entertainment and devastation, totalLocalExpenditure covers only the settlement's own corruption, entertainment and devastation, and netIncome is totalIncome minus totalLocalExpenditure - precisely the income figure the game's own settlement panel shows. Read the totals rather than adding the components up - the engine clamps, halves and applies capability bonuses that have no component of their own, and on Rome several live components are not in this table at all. totalIncomeWithoutAdmin is the odd one out: it is EOP's field, kept for compatibility, and is not a number this game displays anywhere - it drops the admin line and adds three buckets that always read 0. A snapshot - writing into the table changes nothing. With withChange true the table also carries what queued construction will change: a &lt;field>Change for every popGrowth*, order* and money component (its value once every queued building is finished, minus now); populationGrowthChange, publicOrderChange and netIncomeChange, the (+x) figures the settlement panel prints, in percent for the first two and with wages and upkeep left out of the third; and religionChange, an array of the change in each religion's share indexed by religion id, -1.0 to 1.0. With an option as well, the change also counts that construction option as built on top of the queue - the preview the game's own AI weighs a building by - for showing what a building would do before it is queued; an option out of range leaves the queue's change alone. That calculation is a full stats pass, so ask for it only where it is shown.

| Parameter | Type | Description |
| --- | --- | --- |
| `withChange` | `bool` | Default false. |
| `option` | `int` | Optional, with withChange: a constructionOption index, 0-based. |

**Returns** `table?`

### statsLastTurn

```
Settlement.statsLastTurn() -> table?
```

The same numbers as they were last turn.

**Returns** `table?`

### upgrade

```
Settlement.upgrade() -> bool
```

Upgrade one level through the real path.

**Returns** `bool`

### visitingAgents

```
Settlement.visitingAgents(faction: Faction?) -> int
```

How many agents are sitting inside. Anyone who cannot command a land army counts, so generals and family members do not - this is the number the native HUD lights its agents tab from.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction?` | null counts every faction's agents. |

**Returns** `int`
