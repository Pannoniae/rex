---
title: "factionStruct"
description: "A faction."
slug: modders/scripting/reference/lua/factionstruct
titleCaseHeadings: false
---

A faction. Addressed by its stable faction id rather than by a slot handle, so the reference stays usable for the whole campaign - including after the faction is destroyed, which is a state you can ask about through `deadStatus`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ai_label` | `string`<br />read/write | The campaign-AI label from descr_strat, which selects this faction's entry in the campaign AI database. Writing it also relinks the AI parameters. Medieval II only; reads "" in Rome. |
| `aiFaction` | `aiFaction?`<br />read/write | The faction's campaign-AI controller. Writing is refused: the controller is owned by the faction and created and destroyed with it, so swapping the pointer would leak the old one. Reads nil for a faction that has no AI, which includes every human faction. |
| `AIPersonalityName` | `int`<br />read/write | Historical spelling of `aiPersonalityName` (renamed 2024-03-31, d21a0a82). The same field. |
| `aiPersonalityName` | `int`<br />read/write | The AI's troop-production persona (descr_strat's second persona token). Writing it changes what the AI builds, but NOT the sally and risk values - those were bound when the AI object was constructed. |
| `AIPersonalityType` | `int`<br />read/write | Historical spelling of `aiPersonalityType` (renamed 2024-03-31, d21a0a82). The same field. |
| `aiPersonalityType` | `int`<br />read/write | The AI's building-production persona (descr_strat's first persona token). |
| `armiesNum` | `int`<br />read/write | How many armies and navies the faction has, garrisons included. The write is refused: an army needs a tile and at least one unit an integer cannot supply - use `spawnArmy`. |
| `autoManageAll` | `bool`<br />read/write | Whether AI assistants manage every settlement of this faction. |
| `autoManageBuildings` | `bool`<br />read/write | Whether the assistants are allowed to construct buildings. |
| `autoManageRecruitment` | `bool`<br />read/write | Whether the assistants are allowed to recruit troops. |
| `autoManageTaxes` | `bool`<br />read/write | Whether the assistants are allowed to set taxes and the rest of the settlement mechanics. |
| `battlesLost` | `int`<br />read/write | Battles this faction has lost. |
| `battlesWon` | `int`<br />read/write | Battles this faction has won. |
| `capital` | `settlementStruct?`<br />read/write | The faction's capital, or nil if it has none. Writing refuses a settlement this faction does not own. |
| `characterRecordNum` | `int`<br />read/write | Every character record the faction holds - alive, dead, off-map, wives and children included. The write is refused: a record needs a name, an id and family links an integer cannot supply - use `createCharacter`, or let births and adoptions do it. |
| `cultureID` | `int`<br />read/write | The faction's culture index. Writing moves the faction to that culture for real: the live faction, its database record and the culture's faction list all follow, and the change is saved. What does NOT follow is anything already built - unit and building ownership were resolved at load, and existing settlements, forts, ports and watchtowers keep the models they were made from. |
| `deadStatus` | `int`<br />read/write | 0 alive, 1 death pending, 2 dead, 3 dead until resurrected, 4 dead until emerged (Medieval II only). Out-of-range writes are refused. |
| `dipNum` | `int`<br />read/write | The same value as `factionID` - both names address the same member. Kept for compatibility with scripts written against older versions. |
| `facStrat` | `factionRecord?`<br />read/write | The same member as `factionRecord` - both names address it. Kept for compatibility with scripts written against older versions. |
| `factionID` | `int`<br />read/write | The faction's id - its index in the diplomacy array and the key of every per-faction table in the game. The write is refused, because changing it does not move the faction, it makes it unfindable. |
| `factionRecord` | `factionRecord?`<br />read/write | The faction's descr_sm_factions record - colours, culture, banner indices, horde parameters, the roman/barbarian/eastern/slave flags. Writing is refused: the record is the parsed database row, addressed by faction id, so there is no other record a faction could point at. |
| `fortsNum` | `int`<br />read/write | How many forts the faction owns. A LOWER value removes forts for real, from the end of the list, through the engine's own removal path; a higher one is refused, because a fort needs a tile an integer cannot supply - use `createFortXY`. ⚠ A shrink that would have to remove a GARRISONED fort is refused outright rather than half-done, because removing one orphans the army inside it. |
| `freezeFactionAI` | `int`<br />read/write | Non-zero stops the campaign AI acting for this faction. Medieval II only; reads 0 and refuses writes in Rome. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `guildOffersDynamic` (M2EX only) | `bool`<br />read/write | Faction guild offer setting. |
| `guildOffersEffectiveLimit` (M2EX only) | `int`<br />read-only | Effective guild offer limit. |
| `guildOffersPerTurn` (M2EX only) | `int`<br />read/write | Faction guild offer setting. |
| `guildOffersSettlementsRatio` (M2EX only) | `int`<br />read/write | Faction guild offer setting. |
| `hasSeaAccess` | `bool`<br />read/write | Whether one of this faction's regions is a sea region with an open frontier. Writing it holds until the engine recomputes the adjacency, which happens whenever regions change hands - write it from a handler that runs just before the reader you care about. |
| `heir` | `characterRecord?`<br />read/write | The faction heir, or nil if there is none. |
| `incomeDoubled` | `int`<br />read/write | Despite the name, nothing to do with doubling: this is the running total the treasury gains at the end of the turn - regular income + king's purse + merchants + miscellaneous, less army upkeep, wages and the tribute balance. Writing it changes what gets paid out, but the engine rebuilds the total from the ledger whenever anything economic changes, so write it late in the round. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isExcommunicated` | `bool`<br />read/write | Whether the Pope has excommunicated this faction. Medieval II only; reads false and refuses writes in Rome. |
| `isHomeless` | `bool`<br />read-only | Whether the faction currently has can_homeless, zero settlements, and is not a horde or the slave faction. Derived - no write. |
| `isHorde` | `bool`<br />read/write | Whether the faction is currently in horde mode. Writing flips the flag only - it does not create or disband the horde stack. |
| `isPlayerControlled` | `int`<br />read/write | 1 when a human owns this faction, 0 when the AI does. Writing hands the faction over; the AI controller is created or dropped by the engine. |
| `isUndiscovered` | `int`<br />read/write | Non-zero while the faction has not been met by anybody. Medieval II only; reads 0 and refuses writes in Rome. |
| `KingsPurse` | `int`<br />read/write | Historical spelling of `kingsPurse` (renamed 2023-02-20, b9d54b65). The same field. |
| `kingsPurse` | `int`<br />read/write | The fixed per-turn royal income. Medieval II only; reads 0 and refuses writes in Rome, which has no king's purse. |
| `lastOpponentId` | `int`<br />read/write | The faction id this one last fought a battle against. |
| `leader` | `characterRecord?`<br />read/write | The faction leader. Writing runs the full promotion: the previous leader is retitled and the succession bookkeeping re-runs. |
| `localizedName` | `string`<br />read/write | The name shown to the player. Reads the per-faction override if one was set, otherwise the localised string for the faction label. Writing sets the override. |
| `missionCount` | `int`<br />read/write | How many missions this faction currently has active. The write is refused: this is the length of the mission list, and a mission needs a type, a target, a deadline and a reward an integer cannot supply. |
| `money` | `int`<br />read/write | The faction's treasury. Writing sets it outright - it is not booked against an income or expenditure category. |
| `name` | `string`<br />read/write | The internal name, same value as `getFactionName()`. Writing it renames the faction record in place - every data file and script that still names the old one stops resolving, so it is logged loudly. |
| `neighBourFactionsBitmap` | `int`<br />read/write | Historical spelling of `neighbourFactionsBitmap` (fixed in the 2024-06 restructure, a69bd2d4). The same bitmap. |
| `neighbourFactionsBitmap` | `int`<br />read/write | Bit N is set when faction N borders this one. Only the first 32 factions fit - use `isNeighbourFaction` past faction 31. Writing it sets those 32 bits and leaves the rest alone; the faction's own bit is rejected, because nothing may border itself. Holds until the engine recomputes the adjacency. `neighbourRegionsNum` is not touched - no region id is implied by a faction bit. |
| `neighBourRegionsNum` | `int`<br />read/write | Historical spelling of `neighbourRegionsNum` (fixed in the 2024-06 restructure, a69bd2d4). The same count. |
| `neighbourRegionsNum` | `int`<br />read/write | How many regions border this faction's territory. A LOWER value truncates the list for real - the entries past it stop being visible to `getNeighbourRegionID` and to the AI's expansion scoring; a higher one is refused, because each entry is a region id an integer cannot supply. ⚠ Holds only until the engine recomputes the adjacency, which it does every round and whenever regions change hands - the same shelf life as `neighbourFactionsBitmap`. |
| `netIncome` | `int`<br />read-only | Farms + trade + taxes + mining + king's purse - army upkeep - wages - building upkeep (M2), for the current turn. Read-only - the value is derived. |
| `numOfCharacters` | `int`<br />read/write | How many of this faction's characters are on the campaign map. The write is refused: a character needs a record, a tile and a model an integer cannot supply - use `createCharacter` or `spawnArmy`. |
| `numOfNamedCharacters` | `int`<br />read/write | The same value as `characterRecordNum` - both names address the same member. ⚠ The name is a misnomer: it is not just named characters. Kept for compatibility with scripts written against older versions. |
| `otherFactionCount` | `int`<br />read/write | How many per-faction battle records this faction keeps - the valid index range for `getBattleVsFactionStats`. One row per faction that exists, subscripted by faction id and saved at that length, so the number of factions is what sets it. The write is refused. |
| `portsNum` | `int`<br />read/write | How many port buildings the faction owns. The write is refused: a port belongs to the settlement that supplies its coastal tile - build or destroy the port building instead. |
| `regionsOwnedStart` | `int`<br />read/write | How many regions the faction owned at the start of the campaign. A snapshot taken once and then only saved, so a write stands for the rest of the campaign. Its one reader reports `owned now - this` in unsigned arithmetic, so a value above the current count reads back as a huge gain rather than a loss. |
| `religion` | `int`<br />read/write | The faction's religion index, or -1 when it has none. Medieval II only; reads 0 and refuses writes in Rome, which has no faction religion. |
| `revoltReason` | `int`<br />read/write | Why this faction last revolted: 0 end of turn, 1 excommunication, 2 a new leader. Writing it holds until the engine resets it at the top of the next round or the next revolt overwrites it, which is long enough for the revolt event text to read. Medieval II only - Rome keeps no revolt cause and refuses the write. |
| `settlementsCaptured` | `int`<br />read/write | Regions captured. ⚠ The name is a misnomer: the counter behind it counts regions, not settlements. Kept for compatibility with scripts written against older versions. Medieval II only - Rome keeps no such counter. |
| `settlementsLost` | `int`<br />read/write | Regions lost. Same naming caveat as `settlementsCaptured`. Medieval II only. |
| `settlementsNum` | `int`<br />read/write | How many settlements the faction owns. The write is refused: a settlement needs a region, a level and a plan an integer cannot supply - use `addSettlement`, or capture and raze. |
| `spendingLimit` | `float`<br />read/write | The assistants' spend-versus-save balance, 0.0 to 1.0. |
| `spottedCharactersCount` | `int`<br />read/write | How many hiding enemy characters this faction has spotted. The write is refused: every entry names a real character, and the fog of war is what adds and forgets them each turn. |
| `stacksNum` | `int`<br />read/write | The same value as `armiesNum` - both names address the same member. Kept for compatibility with scripts written against older versions. |
| `treasuryTurnStart` | `int`<br />read/write | What the treasury held at the start of this round - a record of the past, not a balance. Writing it moves the "change since last turn" figure the interface and the AI read, and moves no money; the engine re-snapshots it from the live treasury next round. |
| `unitsLost` | `int`<br />read/write | Units this faction has lost. Medieval II only. |
| `unitsRecruited` | `int`<br />read/write | Units this faction has recruited. Medieval II only. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `watchtowersNum` | `int`<br />read/write | How many watchtowers the faction owns. A LOWER value removes watchtowers for real, from the end of the list, through the engine's own removal path; a higher one is refused, because a watchtower needs a tile and a settlement an integer cannot supply - use `createWatchtower`. |
| `winCondition` | `holdRegionsWinCondition?`<br />read/write | The victory condition this faction is playing to, as parsed out of descr_win_conditions.txt. Nil for a faction that has none, which is every faction until that file has been read. Writing is refused: changing a condition means building a whole new one, which is not something a field assignment can express. Every kind of condition reads through this one type. `kind` says which it is; the region-list rows read 0 and nil on the kinds that hold no region list. |

## Methods

### addSettlement

```
factionStruct:addSettlement(xCoord: int, yCoord: int, name: string, level: int, castle: bool) -> settlementStruct?
```

Found a settlement for this faction at a tile. The region must not already have one: this founds the region's MAIN settlement, the one that controls who owns the province. Every refusal - a taken name, an unbuildable tile, a tile that borders another settlement or fort, a region that already has a main - is logged with the reason.

The settlement comes out indistinguishable from a descr_strat one: region label, rally point, area of influence, fishing village on a coastal region, roads and farms, recruitment pool and capabilities are all set up.

EOP's signature has no minor-settlement parameter, so this row cannot found one. Secondary settlements DO exist here - see `isMinorSettlement` and `regionStruct:getSettlement` - but founding one needs the Squirrel api's `foundSettlement`, which takes the extra argument.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |
| `name` | `string` | internal name; must be unique and non-empty. |
| `level` | `int` | a settlement level, village .. huge city. |
| `castle` | `bool` | Medieval II only; ignored in Rome. |

**Returns** `settlementStruct?` — nil when it was refused.

### ancillaryExists

```
factionStruct:ancillaryExists(ancName: string) -> characterRecord?
```

Find the first character record in this faction holding a named ancillary. Walks the record list, so it also finds off-map, retired and dead holders.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancName` | `string` | the ancillary's internal name. |

**Returns** `characterRecord?` — nil when nobody holds it.

### canSeeCharacter

```
factionStruct:canSeeCharacter(candidate: character) -> bool
```

Whether this faction can currently see a character: true unless the character is lying in ambush and has not been spotted.

| Parameter | Type | Description |
| --- | --- | --- |
| `candidate` | `character` | the character to test. |

**Returns** `bool` — false for a dead or null reference.

### changeFactionName

```
factionStruct:changeFactionName(newName: string) -> bool
```

**Deprecated.** localizedName

Historical: set the faction's displayed name (replaced by assigning `localizedName` in e3562f2e, 2023-03-11). The same write.

| Parameter | Type | Description |
| --- | --- | --- |
| `newName` | `string` | The new displayed name. |

**Returns** `bool` — False for a stale faction.

### createCharacter

```
factionStruct:createCharacter(type: string, age: int, name: string, name2: string, subFaction: int, portrait_custom: string, xCoord: int, yCoord: int) -> character?
```

Create a character on the campaign map. Prefer `spawnArmy` unless you want a bare agent.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | a descr_character title, e.g. "named character". |
| `age` | `int` |  |
| `name` | `string` | short name. |
| `name2` | `string` | full name. |
| `subFaction` | `int` | 31 or any out-of-range value disables it. |
| `portrait_custom` | `string` | folder under data/ui/custom_portraits; "" for none. |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |

**Returns** `character?` — nil when the tile is invalid or creation failed.

### createFortXY

```
factionStruct:createFortXY(X: int, Y: int, cultureID: int) -> fortStruct?
```

Build a fort at a tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `X` | `int` |  |
| `Y` | `int` |  |
| `cultureID` | `int` | optional; this faction's own culture if omitted. |

**Returns** `fortStruct?` — nil when the tile will not take one.

### createWatchtower

```
factionStruct:createWatchtower(X: int, Y: int) -> bool
```

Build a watchtower at a tile. The region must have a settlement, which is where the tower's culture comes from.

| Parameter | Type | Description |
| --- | --- | --- |
| `X` | `int` |  |
| `Y` | `int` |  |

**Returns** `bool` — whether it was built.

### deleteFort

```
factionStruct:deleteFort(fort: fortStruct) -> bool
```

Remove one of this faction's forts. Refused while it still has a garrison - move or destroy the army first, or the engine deletes the fort out from under it.

| Parameter | Type | Description |
| --- | --- | --- |
| `fort` | `fortStruct` | must belong to this faction. |

**Returns** `bool` — whether it was removed.

### deleteWatchtower

```
factionStruct:deleteWatchtower(watchtower: watchtowerStruct) -> bool
```

Remove one of this faction's watchtowers. The manager owns the tower and compacts its array, which also clears the tile and this faction's own list. Refused for a tower belonging to somebody else.

| Parameter | Type | Description |
| --- | --- | --- |
| `watchtower` | `watchtowerStruct` | The tower to remove. |

**Returns** `bool` — True when it was removed.

### getAiFactionValues

```
factionStruct:getAiFactionValues() -> aiFactionValues?
```

The campaign AI's absolute statistics for this faction - population, border lengths, fleet and army strength, enemy count. A WRITABLE view of the real row, so `fac:getAiFactionValues().freeStrength = 0` sticks until the next AI turn recomputes it. Recomputed once per AI turn, so it reads all zeroes before the first one of a campaign.

**Returns** `aiFactionValues?` — nil outside a campaign.

### getArmy

```
factionStruct:getArmy(index: int) -> armyStruct?
```

An army by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. armiesNum-1. |

**Returns** `armyStruct?` — nil when the index is out of range.

### getBattleVsFactionStats

```
factionStruct:getBattleVsFactionStats(targetFactionID: int) -> table?
```

This faction's battle record against one other faction. Read-only table with three keys.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFactionID` | `int` | 0 .. otherFactionCount-1. |

**Returns** `table?` — nil when the id is out of range. `lastResult` is 0 lose, 1 draw, 2 win, or -1 when the two have never fought.

### getBuildingUpkeep

```
factionStruct:getBuildingUpkeep() -> int
```

Current faction building maintenance per turn. Medieval II only; 0 on Rome.

**Returns** `int`

### getCharacter

```
factionStruct:getCharacter(index: int) -> character?
```

An on-map character by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. numOfCharacters-1. |

**Returns** `character?` — nil when the index is out of range.

### getCharacterByLabel

```
factionStruct:getCharacterByLabel(label: string) -> characterRecord?
```

Find one of this faction's character records by its script label. Rome's records carry no labels, so it always reads nil there.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | the label from descr_strat or spawn_army. |

**Returns** `characterRecord?` — nil when no record carries that label.

### getCharacterCountOfType

```
factionStruct:getCharacterCountOfType(charType: int) -> int
```

How many alive characters of one type the faction has on the map.

| Parameter | Type | Description |
| --- | --- | --- |
| `charType` | `int` | a characterType enum value. |

**Returns** `int` — 0 for an unknown type.

### getCharacterRecord

```
factionStruct:getCharacterRecord(index: int) -> characterRecord?
```

A character record by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. characterRecordNum-1. |

**Returns** `characterRecord?` — nil when the index is out of range.

### getFactionEconomy

```
factionStruct:getFactionEconomy(turnsAgo: int) -> table?
```

The faction's income and expenditure for one past turn. Read-only table with 24 keys. `adminIncome`, `corruptionExpense` and `devastationExpense` always read 0 - neither game keeps those buckets - and `merchantIncome` / `kingsPurseIncome` read 0 in Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `turnsAgo` | `int` | 0 is the current turn, 1 the previous. ⚠ The lookup wraps by the number of turns KEPT, not by ten: on turn 1 every value of turnsAgo up to 1 reads turn 1, on turn 3 turnsAgo 5 reads the oldest turn. Kept for compatibility with scripts written against older versions. |

**Returns** `table?` — nil only for a negative turnsAgo or one more than a wrap back.

### getFactionName

```
factionStruct:getFactionName() -> string
```

The faction's internal (unlocalised) name, as it is spelled in descr_sm_factions.txt.

**Returns** `string` — e.g. "england".

### getFactionRanking

```
factionStruct:getFactionRanking(turnNumber: int) -> table?
```

The faction's score components for one turn of the campaign so far. Read-only table with six keys (`totalRankingScore`, `militaryRankingScore`, `productionRankingScore`, `territoryRankingScore`, `financialRankingScore`, `populationRankingScore`) and the same six numbers again without the `Score` suffix.

| Parameter | Type | Description |
| --- | --- | --- |
| `turnNumber` | `int` | 0 .. the number of turns scored so far. |

**Returns** `table?` — nil when that turn is not in the score history.

### getFactionStanding

```
factionStruct:getFactionStanding(targetFaction: factionStruct) -> float?
```

The diplomatic standing between two factions, -1.0 to 1.0. Passing this faction itself reads its global standing. Medieval II only - Rome stores an integer aggression level on a different scale, so it reads nil there.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFaction` | `factionStruct` | the other faction. |

**Returns** `float?` — nil in Rome, or for a dead reference.

### getFort

```
factionStruct:getFort(index: int) -> fortStruct?
```

A fort by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. fortsNum-1. |

**Returns** `fortStruct?` — nil when the index is out of range.

### getInterFactionLTGD

```
factionStruct:getInterFactionLTGD(targetFaction: factionStruct) -> interFactionLTGD?
```

The campaign AI's view of this faction's position relative to one other faction - the numbers the long-term-goal director scores an invasion with. A WRITABLE view of the real row.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFaction` | `factionStruct` | the other faction. |

**Returns** `interFactionLTGD?` — nil outside a campaign, or for a faction pair the AI keeps no row for.

### getMapInfo

```
factionStruct:getMapInfo(fromFaction: factionStruct) -> bool
```

Copy another faction's explored map into this one's - the tile half of a map-information trade. Tiles arrive explored, not watched. ⚠ The diplomatic bookkeeping is deliberately NOT done - only the tiles move.

| Parameter | Type | Description |
| --- | --- | --- |
| `fromFaction` | `factionStruct` | whose knowledge to take. |

**Returns** `bool` — whether the merge happened.

### getNamedCharacter

```
factionStruct:getNamedCharacter(index: int) -> characterRecord?
```

The same call as `getCharacterRecord`. Kept for compatibility with scripts written against older versions.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. characterRecordNum-1. |

**Returns** `characterRecord?` — nil when the index is out of range.

### getNeighbourRegionID

```
factionStruct:getNeighbourRegionID(index: int) -> int
```

A bordering region's id by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. neighbourRegionsNum-1. |

**Returns** `int` — -1 when the index is out of range.

### getPort

```
factionStruct:getPort(index: int) -> portStruct?
```

A port by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. portsNum-1. |

**Returns** `portStruct?` — nil when the index is out of range.

### getSettlement

```
factionStruct:getSettlement(index: int) -> settlementStruct?
```

A settlement by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. settlementsNum-1. |

**Returns** `settlementStruct?` — nil when the index is out of range.

### getSpottedCharacter

```
factionStruct:getSpottedCharacter(index: int) -> character?
```

A spotted hiding character by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. spottedCharactersCount-1. |

**Returns** `character?` — nil when the index is out of range.

### getStack

```
factionStruct:getStack(index: int) -> armyStruct?
```

The same call as `getArmy`. Kept for compatibility with scripts written against older versions.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. stacksNum-1. |

**Returns** `armyStruct?` — nil when the index is out of range.

### getTileVisibility

```
factionStruct:getTileVisibility(x: int, y: int) -> int?
```

What this faction knows about one tile: 0 never seen and never revealable, 1 never seen, 2 explored but not currently watched, 3 or more currently watched (the value counts viewers).

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `int?` — nil when the tile is off the map.

### getWatchtower

```
factionStruct:getWatchtower(index: int) -> watchtowerStruct?
```

A watchtower by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. watchtowersNum-1. |

**Returns** `watchtowerStruct?` — nil when the index is out of range.

### hasMilitaryAccess

```
factionStruct:hasMilitaryAccess(targetFaction: factionStruct) -> bool
```

Whether this faction has military access to another's territory. Reads the raw diplomacy bit, so a faction does NOT automatically have access to itself.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFaction` | `factionStruct` | whose land. |

**Returns** `bool`

### hideRevealedTile

```
factionStruct:hideRevealedTile(x: int, y: int) -> bool
```

Drop one viewer from a tile. A tile with no viewers left settles at explored-but-unwatched and its objects become remembered markers.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — false when the tile is off the map.

### isNeighbourFaction

```
factionStruct:isNeighbourFaction(targetFaction: factionStruct) -> bool
```

Whether another faction borders this one. Unlike `neighbourFactionsBitmap` this is correct past faction 31.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFaction` | `factionStruct` | the faction to test. |

**Returns** `bool`

### isNeighbourRegion

```
factionStruct:isNeighbourRegion(regionID: int) -> bool
```

Whether a region borders this faction's territory.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionID` | `int` | the region id. |

**Returns** `bool`

### resetGuildOffersSettings

**M2EX only.**

```
factionStruct:resetGuildOffersSettings()
```

Restore global guild offer settings.

### revealTile

```
factionStruct:revealTile(x: int, y: int) -> bool
```

Give this faction live vision of one tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — false when the tile is off the map.

### setCapital

```
factionStruct:setCapital(newCapital: settlementStruct) -> bool
```

Make a settlement the faction capital.

| Parameter | Type | Description |
| --- | --- | --- |
| `newCapital` | `settlementStruct` | must belong to this faction. |

**Returns** `bool` — whether the capital changed.

### setCharacterNameFaction

```
factionStruct:setCharacterNameFaction(characterTypeIndex: int, factionID: int) -> bool
```

Choose which faction's name pool one character type draws from. Medieval II only - Rome has no per-character-type name factions.

| Parameter | Type | Description |
| --- | --- | --- |
| `characterTypeIndex` | `int` | a characterType enum value. |
| `factionID` | `int` | the faction whose names to use. |

**Returns** `bool` — whether it was set.

### setColor

```
factionStruct:setColor(R: int, G: int, B: int) -> bool
```

Set the faction's primary colour. Channels are 0-255. The strat radar is refreshed; the aerial map's region-border materials are built once at map open and will not pick the change up until the next one.

| Parameter | Type | Description |
| --- | --- | --- |
| `R` | `int` |  |
| `G` | `int` |  |
| `B` | `int` |  |

**Returns** `bool` — false when a channel is out of range.

### setFactionBanner

```
factionStruct:setFactionBanner(facName: string) -> bool
```

Make this faction wear another faction's banner, standard, symbol and UI logos. Saved with the campaign. Medieval II only - Rome reads its banner straight off the faction type.

| Parameter | Type | Description |
| --- | --- | --- |
| `facName` | `string` | the other faction's internal name. |

**Returns** `bool` — false for an unknown faction name.

### setFactionStanding

```
factionStruct:setFactionStanding(targetFaction: factionStruct, factionStanding: float) -> bool
```

Set the diplomatic standing between two factions. Clamped to the database's min and max. Passing this faction itself sets its global standing. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFaction` | `factionStruct` | the other faction. |
| `factionStanding` | `float` | -1.0 to 1.0. |

**Returns** `bool` — whether it was set.

### setLeader

```
factionStruct:setLeader(newLeader: characterRecord, onlyLeader: bool) -> bool
```

Make a character record the faction leader.

| Parameter | Type | Description |
| --- | --- | --- |
| `newLeader` | `characterRecord` | must belong to this faction. |
| `onlyLeader` | `bool` | false refuses when the faction already has a leader. |

**Returns** `bool` — whether the promotion happened.

### setMilitaryAccess

```
factionStruct:setMilitaryAccess(targetFaction: factionStruct, hasMilitaryAccess: bool) -> bool
```

Grant or revoke this faction's military access to another's territory. One-way: call it again with the factions swapped for the other direction.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFaction` | `factionStruct` | whose land. |
| `hasMilitaryAccess` | `bool` | grant or revoke. |

**Returns** `bool` — whether it was set.

### setSecondaryColor

```
factionStruct:setSecondaryColor(R: int, G: int, B: int) -> bool
```

Set the faction's secondary colour. Same caveats as `setColor`.

| Parameter | Type | Description |
| --- | --- | --- |
| `R` | `int` |  |
| `G` | `int` |  |
| `B` | `int` |  |

**Returns** `bool` — false when a channel is out of range.

### setTileVisibility

```
factionStruct:setTileVisibility(x: int, y: int, visibility: int) -> bool
```

Set what this faction knows about one tile. 3 or more reveals it with live vision, 2 leaves it explored-but-unwatched. 0 and 1 are refused: the engine's fog table has no route back below explored short of wiping the whole map.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `visibility` | `int` | a tileVisibility enum value. |

**Returns** `bool` — whether it was set.

### spawnArmy

```
factionStruct:spawnArmy(name: string, name2: string, type: int, label: string, portrait: string, x: int, y: int, age: int, family: bool, subFaction: int, unitIndex: int, exp: int, wpn: int, armour: int, soldiers: int) -> armyStruct?
```

Create a general or agent with one unit under him, the way the `spawn_army` campaign-script command does.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | short name. |
| `name2` | `string` | full name; "" splits `name` into both parts. |
| `type` | `int` | a characterType enum value. |
| `label` | `string` | script label, ignored if label already exists. |
| `portrait` | `string` | custom portrait folder, or nil. |
| `x` | `int` |  |
| `y` | `int` |  |
| `age` | `int` |  |
| `family` | `bool` | a family member, hung under an available father (or made family head when he leads the faction). With no free child slot anywhere in the tree he is spawned as an ordinary non-family general instead, as `spawn_army` does, and a warning is logged. |
| `subFaction` | `int` | 31 or out of range disables it. |
| `unitIndex` | `int` | EDU record index; negative for no unit. |
| `exp` | `int` |  |
| `wpn` | `int` | weapon upgrade level. |
| `armour` | `int` | armour upgrade level. |
| `soldiers` | `int` | optional; the unit's default size if omitted. |

**Returns** `armyStruct?` — nil when the tile is occupied or invalid.

### splitArmy

```
factionStruct:splitArmy(units: array, targetX: int, targetY: int) -> armyStruct?
```

Move a set of units out of their stack to a target tile, merging, embarking or entering a settlement as the engine sees fit. Every unit must belong to this faction and to the same army.

| Parameter | Type | Description |
| --- | --- | --- |
| `units` | `array` | a list of unit references. |
| `targetX` | `int` |  |
| `targetY` | `int` |  |

**Returns** `armyStruct?` — the resulting army, or nil if the split was refused.
