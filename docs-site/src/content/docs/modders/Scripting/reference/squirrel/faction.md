---
title: "Faction"
description: "A faction."
slug: modders/scripting/reference/squirrel/faction
titleCaseHeadings: false
---

A faction. Addressed by its stable faction id, so the reference stays usable for the whole campaign - including after the faction is destroyed, which is a state you can ask about through `status`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ai` | `FactionAi?`<br />read-only | The faction's campaign-AI controller, or null for a human faction. Read-only - the controller is owned by the faction and created and destroyed with it. |
| `aiBuildingPersona` | `int`<br />read/write | The AI's building-production persona index. |
| `aiFrozen` | `int`<br />read/write | Non-zero stops the campaign AI acting for this faction. Medieval II only. |
| `aiLabel` | `string`<br />read/write | The campaign-AI label, which selects this faction's entry in the campaign AI database. Writing it relinks the parameters too. Medieval II only. |
| `aiTroopPersona` | `int`<br />read/write | The AI's troop-production persona index. Writing it changes what the AI builds but NOT its sally and risk values, which were bound when the AI was built. |
| `armyCount` | `int`<br />read-only | How many armies and navies, garrisons included. |
| `autoManageAll` | `bool`<br />read/write | Whether AI assistants manage every settlement of this faction. |
| `autoManageBuildings` | `bool`<br />read/write | Whether the assistants may construct buildings. |
| `autoManageRecruitment` | `bool`<br />read/write | Whether the assistants may recruit troops. |
| `autoManageTaxes` | `bool`<br />read/write | Whether the assistants may set taxes and the rest of the settlement mechanics. |
| `battlesLost` | `int`<br />read/write | Battles lost. |
| `battlesWon` | `int`<br />read/write | Battles won. |
| `capital` | `Settlement?`<br />read/write | The faction's capital. Writing refuses a settlement this faction does not own. |
| `characterCount` | `int`<br />read-only | How many characters are on the campaign map. |
| `characterRecordCount` | `int`<br />read-only | Every character record the faction holds - alive, dead, off-map, wives and children included. |
| `cultureId` | `int`<br />read/write | The faction's culture index. Writing moves the faction to that culture for real - the live faction, its database record and the culture's faction list all follow, and the change is saved. What cannot follow is anything already built: unit and building ownership were resolved at load, and existing settlements, forts, ports and watchtowers keep the models they were made from. |
| `displayName` | `string`<br />read/write | The name shown to the player. |
| `fortCount` | `int`<br />read-only | How many forts the faction owns. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `guildOffersDynamic` (M2EX only) | `bool`<br />read/write | Faction guild offer setting. |
| `guildOffersEffectiveLimit` (M2EX only) | `int`<br />read-only | Effective guild offer limit. |
| `guildOffersPerTurn` (M2EX only) | `int`<br />read/write | Faction guild offer setting. |
| `guildOffersSettlementsRatio` (M2EX only) | `int`<br />read/write | Faction guild offer setting. |
| `hasSeaAccess` | `bool`<br />read/write | Whether one of this faction's regions is a sea region with an open frontier. A write holds until the engine recomputes the adjacency, which happens whenever regions change hands. |
| `heir` | `CharacterRecord?`<br />read/write | The faction heir, or null. |
| `id` | `int`<br />read-only | The faction id. Immutable - it is the key of every per-faction table in the game. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isExcommunicated` | `bool`<br />read/write | Whether the Pope has excommunicated this faction. Medieval II only. |
| `isHomeless` | `bool`<br />read-only | Whether the faction currently has can_homeless, zero settlements, and is not a horde or the slave faction. Read-only - derived from descr plus campaign state. |
| `isHorde` | `bool`<br />read/write | Whether the faction is in horde mode. Writing flips the flag only; it does not create or disband the horde stack. |
| `isPlayerControlled` | `int`<br />read/write | 1 when a human owns this faction, 0 when the AI does. Writing hands it over. |
| `isUndiscovered` | `int`<br />read/write | Non-zero while nobody has met this faction. Medieval II only. |
| `kingsPurse` | `int`<br />read/write | The fixed per-turn royal income. Medieval II only; reads 0 in Rome. |
| `lastOpponentId` | `int`<br />read/write | The faction id this one last fought. |
| `leader` | `CharacterRecord?`<br />read/write | The faction leader. Writing runs the full promotion. |
| `logoId` | `int`<br />read-only | Shared-page sprite id of this faction's LARGE logo. Load it with UI.loadSpriteById(id, UI.PAGE_SHARED), then draw it with UI.image / UI.imageButton, or point a widget at it with UI.imageSet. |
| `marriageOfferPartner` | `CharacterRecord?`<br />read-only | The family member the engine's marriage offer is for: the daughter a suitor or the son a bride was made for. Readable inside OfferedForMarriage and while the offer is open; null otherwise. Medieval II only. |
| `missionCount` | `int`<br />read-only | How many missions are currently active. |
| `money` | `int`<br />read/write | The treasury. Writing sets it outright, without booking it against an income or expenditure category. |
| `name` | `string`<br />read-only | The internal name from descr_sm_factions.txt, e.g. "england". |
| `neighbourFactionMask` | `int`<br />read/write | Bit N is set when faction N borders this one. Only the first 32 factions fit - use isNeighbourFaction past that. Writing sets those 32 bits and leaves the rest alone; the faction's own bit is rejected, because nothing borders itself. Holds until the engine recomputes the adjacency, and does not touch neighbourRegionCount - no region is implied by a faction bit. |
| `neighbourRegionCount` | `int`<br />read-only | How many regions border this faction's territory. |
| `netIncome` | `int`<br />read-only | Farms + trade + taxes + mining + king's purse - army upkeep - wages - building upkeep (M2), this turn. |
| `portCount` | `int`<br />read-only | How many port buildings the faction owns. |
| `projectedIncome` | `int`<br />read/write | What the treasury actually gains at the end of this turn, and the number the campaign HUD shows in brackets: `netIncome` plus merchants, miscellaneous and the tribute balance, less the games not yet billed during this faction's own turn. Writing it sets the raw per-turn income, which the engine rebuilds from the ledger on any economic change - write it late. |
| `record` | `FactionRecord?`<br />read-only | The faction's descr_sm_factions record - colours, culture, banner indices, horde parameters, the roman/barbarian/eastern/slave flags. Read-only: the record is the database row for this faction id, so there is no other one to point at. |
| `regionsAtStart` | `int`<br />read/write | How many regions the faction owned when the campaign began. Taken once and then only saved, so a write stands for the rest of the campaign. Its one reader reports "owned now minus this" in unsigned arithmetic, so a value above the current count reads back as a huge gain rather than a loss. |
| `regionsCaptured` | `int`<br />read/write | Regions captured. Medieval II only - Rome keeps no such counter. |
| `regionsLost` | `int`<br />read/write | Regions lost. Medieval II only. |
| `religionId` | `int`<br />read/write | The faction's religion index, -1 for none. Medieval II only; reads 0 in Rome. |
| `revoltReason` | `int`<br />read/write | Why this faction last revolted: 0 end of turn, 1 excommunication, 2 a new leader. A write holds until the engine resets it next round or the next revolt overwrites it - long enough for the revolt event text to read it. Medieval II only; Rome keeps no revolt cause. |
| `settlementCount` | `int`<br />read-only | How many settlements the faction owns. |
| `smallLogoId` | `int`<br />read-only | Shared-page sprite id of this faction's SMALL logo (honours the banner override). Load it with UI.loadSpriteById(id, UI.PAGE_SHARED), then draw it with UI.image / UI.imageButton, or point a widget at it with UI.imageSet. |
| `spendingLimit` | `float`<br />read/write | The assistants' spend-versus-save balance, 0.0 to 1.0. |
| `spottedCharacterCount` | `int`<br />read-only | How many hiding enemy characters this faction has spotted. |
| `status` | `int`<br />read/write | 0 alive, 1 death pending, 2 dead, 3 dead until resurrected, 4 dead until emerged (Medieval II only). |
| `trackedFactionCount` | `int`<br />read-only | How many per-faction battle records this faction keeps. |
| `treasuryAtTurnStart` | `int`<br />read/write | What the treasury held at the start of this round - a record of the past, not a balance. Writing it moves the "change since last turn" figure the interface and the AI read, and moves no money; the engine re-snapshots it next round. |
| `unitsLost` | `int`<br />read/write | Units lost. Medieval II only. |
| `unitsRecruited` | `int`<br />read/write | Units recruited. Medieval II only. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `watchtowerCount` | `int`<br />read-only | How many watchtowers the faction owns. |
| `winCondition` | `WinCondition?`<br />read-only | The victory condition this faction is playing to, or null when it has none. Read-only: changing a condition means building a whole new one. |

## Methods

### aiStats

```
Faction.aiStats() -> FactionAiStats?
```

The campaign AI's absolute statistics for this faction - population, border lengths, fleet and army strength, enemy count. A writable view of the real row; recomputed once per AI turn, so it reads all zeroes before the first one.

**Returns** `FactionAiStats?` — null outside a campaign.

### aiStatsVs

```
Faction.aiStatsVs(other: Faction) -> FactionPairAiStats?
```

The campaign AI's view of this faction's position relative to another - the numbers the long-term-goal director scores an invasion with. A writable view of the real row.

| Parameter | Type | Description |
| --- | --- | --- |
| `other` | `Faction` |  |

**Returns** `FactionPairAiStats?` — null outside a campaign.

### army

```
Faction.army(index: int) -> Army?
```

An army by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. armyCount-1. |

**Returns** `Army?` — null when out of range.

### battleStatsVs

```
Faction.battleStatsVs(targetFactionId: int) -> table?
```

This faction's battle record against one other faction, as a read-only table {battlesWon, battlesLost, lastResult}.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFactionId` | `int` | 0 .. trackedFactionCount-1. |

**Returns** `table?` — null when out of range. lastResult is 0 lose, 1 draw, 2 win, -1 never fought.

### canSee

```
Faction.canSee(candidate: Character) -> bool
```

Whether this faction can currently see a character.

| Parameter | Type | Description |
| --- | --- | --- |
| `candidate` | `Character` |  |

**Returns** `bool`

### character

```
Faction.character(index: int) -> Character?
```

An on-map character by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. characterCount-1. |

**Returns** `Character?` — null when out of range.

### characterRecord

```
Faction.characterRecord(index: int) -> CharacterRecord?
```

A character record by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. characterRecordCount-1. |

**Returns** `CharacterRecord?` — null when out of range.

### countCharactersOfType

```
Faction.countCharactersOfType(characterType: int) -> int
```

How many alive characters of one type the faction has on the map.

| Parameter | Type | Description |
| --- | --- | --- |
| `characterType` | `int` |  |

**Returns** `int`

### createCharacter

```
Faction.createCharacter(type: string, age: int, name: string, lastName: string, subFaction: int, portrait: string, x: int, y: int) -> Character?
```

Create a character on the campaign map. Prefer spawnArmy unless you want a bare agent.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | a descr_character title, e.g. "named character". |
| `age` | `int` |  |
| `name` | `string` | short name. |
| `lastName` | `string` | full name. |
| `subFaction` | `int` | out of range disables it. |
| `portrait` | `string` | custom-portrait folder, or "". |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `Character?` — null when the tile is invalid.

### createFort

```
Faction.createFort(x: int, y: int, cultureId: int) -> Fort?
```

Build a fort at a tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `cultureId` | `int` | negative for this faction's own culture. |

**Returns** `Fort?` — null when the tile will not take one.

### createWatchtower

```
Faction.createWatchtower(x: int, y: int) -> bool
```

Build a watchtower at a tile. The region must have a settlement, which is where the tower's culture comes from.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — whether it was built.

### deleteFort

```
Faction.deleteFort(fort: Fort) -> bool
```

Remove one of this faction's forts. Refused while it still has a garrison.

| Parameter | Type | Description |
| --- | --- | --- |
| `fort` | `Fort` |  |

**Returns** `bool`

### economyAt

```
Faction.economyAt(turnsAgo: int) -> table?
```

Income and expenditure for one past turn, as a read-only table of 26 keys. corruptionExpense and devastationExpense are always 0: settlement corruption and devastation are in otherExpense. merchantIncome and kingsPurseIncome are 0 in Rome, where missionIncome and missionExpense are the senate's.

| Parameter | Type | Description |
| --- | --- | --- |
| `turnsAgo` | `int` | 0 is the current turn, 9 the oldest kept. |

**Returns** `table?` — null past the ring or the campaign's age.

### findAncillaryHolder

```
Faction.findAncillaryHolder(ancillaryName: string) -> CharacterRecord?
```

The first character record in this faction holding a named ancillary, including off-map, retired and dead holders.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillaryName` | `string` |  |

**Returns** `CharacterRecord?`

### findCharacterByLabel

```
Faction.findCharacterByLabel(label: string) -> CharacterRecord?
```

Find one of this faction's character records by script label. Rome's records carry no labels, so it always reads null there.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |

**Returns** `CharacterRecord?`

### fort

```
Faction.fort(index: int) -> Fort?
```

A fort by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. fortCount-1. |

**Returns** `Fort?` — null when out of range.

### foundSettlement

```
Faction.foundSettlement(x: int, y: int, name: string, level: int, castle: bool, secondary: bool) -> Settlement?
```

Found a settlement for this faction at a tile. The result is indistinguishable from one declared in descr_strat: region label, rally point, area of influence, a fishing village on a coastal region, roads and farms, recruitment pool and capabilities are all set up. Every refusal - a taken name, an unbuildable tile, a tile bordering another settlement or fort, the wrong settlement slot state - is logged with the reason.

A region has one MAIN settlement, which alone decides who owns the province, and any number of SECONDARY ones alongside it. A secondary may belong to a different faction from the region without changing who owns it.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `name` | `string` | internal name; must be unique and non-empty. |
| `level` | `int` | a settlement level, village .. huge city. |
| `castle` | `bool` | Medieval II only; ignored in Rome. |
| `secondary` | `bool` | false founds the region's main settlement and needs the slot free; true founds a satellite and needs a main to already be there. |

**Returns** `Settlement?` — null when it was refused.

### getBuildingUpkeep

```
Faction.getBuildingUpkeep() -> int
```

Current faction building maintenance per turn. Medieval II only; 0 on Rome.

**Returns** `int`

### hasMilitaryAccess

```
Faction.hasMilitaryAccess(target: Faction) -> bool
```

Whether this faction has military access to another's territory. One-way.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Faction` |  |

**Returns** `bool`

### hideTile

```
Faction.hideTile(x: int, y: int) -> bool
```

Drop one viewer from a tile; with none left it settles at explored.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool`

### isNeighbourFaction

```
Faction.isNeighbourFaction(other: Faction) -> bool
```

Whether another faction borders this one.

| Parameter | Type | Description |
| --- | --- | --- |
| `other` | `Faction` |  |

**Returns** `bool`

### isNeighbourRegion

```
Faction.isNeighbourRegion(regionId: int) -> bool
```

Whether a region borders this faction's territory.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionId` | `int` |  |

**Returns** `bool`

### isValid

```
Faction.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### neighbourRegionId

```
Faction.neighbourRegionId(index: int) -> int
```

A bordering region's id by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `int` — -1 when out of range.

### port

```
Faction.port(index: int) -> Port?
```

A port by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. portCount-1. |

**Returns** `Port?` — null when out of range.

### rankingAt

```
Faction.rankingAt(turnNumber: int) -> table?
```

The faction's six score components for one scored turn, as a read-only table.

| Parameter | Type | Description |
| --- | --- | --- |
| `turnNumber` | `int` |  |

**Returns** `table?` — null when that turn is not in the score history.

### resetGuildOffersSettings

**M2EX only.**

```
Faction.resetGuildOffersSettings()
```

Restore global guild offer settings.

### revealTile

```
Faction.revealTile(x: int, y: int) -> bool
```

Give this faction live vision of one tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool`

### setBannerFrom

```
Faction.setBannerFrom(factionName: string) -> bool
```

Wear another faction's banner, standard, symbol and UI logos. Saved with the campaign. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionName` | `string` | the other faction's internal name. |

**Returns** `bool`

### setColour

```
Faction.setColour(red: int, green: int, blue: int) -> bool
```

Set the faction's primary colour, channels 0-255. The strat radar refreshes; the aerial map's border materials are built at map open and will not.

| Parameter | Type | Description |
| --- | --- | --- |
| `red` | `int` |  |
| `green` | `int` |  |
| `blue` | `int` |  |

**Returns** `bool`

### setLeader

```
Faction.setLeader(newLeader: CharacterRecord, replaceExisting: bool) -> bool
```

Make a character record the faction leader.

| Parameter | Type | Description |
| --- | --- | --- |
| `newLeader` | `CharacterRecord` | must be in this faction. |
| `replaceExisting` | `bool` | false refuses when a leader already exists. |

**Returns** `bool` — whether the promotion happened.

### setMilitaryAccess

```
Faction.setMilitaryAccess(target: Faction, access: bool) -> bool
```

Grant or revoke this faction's military access to another's territory. One-way.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Faction` |  |
| `access` | `bool` |  |

**Returns** `bool`

### setNameFaction

```
Faction.setNameFaction(characterType: int, nameFactionId: int) -> bool
```

Choose which faction's name pool one character type draws from. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `characterType` | `int` |  |
| `nameFactionId` | `int` |  |

**Returns** `bool`

### setSecondaryColour

```
Faction.setSecondaryColour(red: int, green: int, blue: int) -> bool
```

Set the faction's secondary colour, 0-255.

| Parameter | Type | Description |
| --- | --- | --- |
| `red` | `int` |  |
| `green` | `int` |  |
| `blue` | `int` |  |

**Returns** `bool`

### setStandingTowards

```
Faction.setStandingTowards(target: Faction, standing: float) -> bool
```

Set the diplomatic standing towards another faction, clamped to the database's range. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Faction` |  |
| `standing` | `float` |  |

**Returns** `bool`

### setTileVisibility

```
Faction.setTileVisibility(x: int, y: int, visibility: int) -> bool
```

Set what this faction knows about one tile. 3 or more reveals with live vision, 2 leaves it explored. 0 and 1 are refused - there is no route back below explored.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `visibility` | `int` |  |

**Returns** `bool`

### settlement

```
Faction.settlement(index: int) -> Settlement?
```

A settlement by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. settlementCount-1. |

**Returns** `Settlement?` — null when out of range.

### spawnArmy

```
Faction.spawnArmy(name: string, lastName: string, characterType: int, label: string, portrait: string, x: int, y: int, age: int, family: bool, subFaction: int, unitIndex: int, experience: int, weaponUpgrade: int, armourUpgrade: int, soldiers: int) -> Army?
```

Create a general or agent with one unit under him.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | short name. |
| `lastName` | `string` | "" splits `name` into both parts. |
| `characterType` | `int` |  |
| `label` | `string` | script label, ignored if label already exists |
| `portrait` | `string` |  |
| `x` | `int` |  |
| `y` | `int` |  |
| `age` | `int` |  |
| `family` | `bool` | a family member, hung under an available father (or made family head when he leads the faction). With no free child slot anywhere in the tree he is spawned as an ordinary non-family general instead, as `spawn_army` does, and a warning is logged. |
| `subFaction` | `int` |  |
| `unitIndex` | `int` | EDU record index; negative for none. |
| `experience` | `int` |  |
| `weaponUpgrade` | `int` |  |
| `armourUpgrade` | `int` |  |
| `soldiers` | `int` | negative for the unit's default size. |

**Returns** `Army?` — null when the tile is occupied or invalid.

### splitArmy

```
Faction.splitArmy(units: array, x: int, y: int) -> Army?
```

Move a set of units out of their stack to a target tile. Every unit must belong to this faction and to the same army.

| Parameter | Type | Description |
| --- | --- | --- |
| `units` | `array` | an array of Unit references. |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `Army?` — the resulting army, or null if the split was refused.

### spottedCharacter

```
Faction.spottedCharacter(index: int) -> Character?
```

A spotted hiding character by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. spottedCharacterCount-1. |

**Returns** `Character?` — null when out of range.

### standingTowards

```
Faction.standingTowards(target: Faction) -> float?
```

The diplomatic standing towards another faction, -1.0 to 1.0. Passing this faction itself reads its global standing. Medieval II only - null in Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Faction` |  |

**Returns** `float?`

### takeMapInfoFrom

```
Faction.takeMapInfoFrom(from: Faction) -> bool
```

Copy another faction's explored map into this one's. Tiles arrive explored, not watched, and no diplomatic bookkeeping is done.

| Parameter | Type | Description |
| --- | --- | --- |
| `from` | `Faction` |  |

**Returns** `bool`

### tileVisibility

```
Faction.tileVisibility(x: int, y: int) -> int?
```

What this faction knows about one tile: 0 never seen and never revealable, 1 never seen, 2 explored, 3 or more currently watched.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `int?` — null when the tile is off the map.

### watchtower

```
Faction.watchtower(index: int) -> Watchtower?
```

A watchtower by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. watchtowerCount-1. |

**Returns** `Watchtower?` — null when out of range.
