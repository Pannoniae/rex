---
title: "campaignStruct"
description: "The campaign - the singleton the whole strategy game hangs off."
slug: modders/scripting/reference/lua/campaignstruct
titleCaseHeadings: false
---

The campaign - the singleton the whole strategy game hangs off. There is exactly one and it exists for the whole process, so this reference never goes stale - ask `isLoaded` whether a campaign is actually open.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `battleDifficultyFaction` | `int[]`<br />read-only | Per-faction battle difficulty, 1-BASED. A read-only snapshot, like the campaign-difficulty table above - writing into the table changes the copy, not the campaign. The house Squirrel API has a per-faction setter; a write there lands on the NEXT battle, never on one already running. |
| `BrigandSpawnValue` | `float`<br />read/write | Historical spelling of `brigandSpawnValue` - the same field. Kept for compatibility with scripts written against older versions. |
| `brigandSpawnValue` | `float`<br />read/write | Brigand spawn rate - LOWER spawns more; the descr_strat default is 10. Writable, read live by the per-round brigand pass. ⚠ Must be above 0: the spawn chance divides by it. |
| `campaignDifficultyFaction` | `int[]`<br />read-only | Per-faction campaign difficulty, 1-BASED: add 1 to the faction id. A read-only snapshot - writing into the table changes the copy, not the campaign. The house Squirrel API has a per-faction setter. |
| `campaignWinnerID` | `int`<br />read/write | The faction id that won, or the invalid-faction value while nobody has. Writing it RECORDS a winner; it does not end the campaign. Medieval II only. |
| `collegeOfCardinals` | `collegeOfCardinals?`<br />read-only | The College of Cardinals. Medieval II only, and nil even there until a campaign with a papal faction has opened. Read-only - there is one college and nothing to point it at. |
| `constantinopleSettlement` | `settlementStruct?`<br />read/write | The settlement the engine treats as Constantinople. Same deal as `romeSettlement`. |
| `crusade` | `crusadeStruct?`<br />read-only | The crusade slot. There is exactly one per campaign and it always exists - ask `outcome` and `targetSettlement` whether one is running. Medieval II only. |
| `currentDate` | `float`<br />read/write | The current year. Writing it moves the calendar and NOT the turn counter. |
| `currentFaction` | `factionStruct?`<br />read/write | The faction whose turn it is. The write is refused - the turn faction, its turn-order index and the per-faction turn bookkeeping are advanced together, and writing one of the three ends the round. |
| `currentSeason` | `int`<br />read/write | The current season: 0 summer, 1 winter, and the two extra seasons APPENDED after them - 2 spring, 3 autumn. A script written for a two-season mod keeps working; a four-season mod gets distinct values instead of spring and autumn aliasing onto winter and summer. Writes take the same numbering. |
| `currentseason` | `int`<br />read/write | Historical spelling of `currentSeason` - the same field. Kept for compatibility with scripts written against older versions. |
| `currentTimeInBattle` | `float`<br />read/write | Hours into the current battle day, 0-24. |
| `daysInBattle` | `int`<br />read/write | Days elapsed in the current battle. Total battle time is `daysInBattle*24 + currentTimeInBattle`. Writing it also regenerates the sun and moon positions. |
| `endDate` | `float`<br />read/write | The year the campaign ends. |
| `endSeason` | `int`<br />read/write | The season the campaign ends. Same numbering as `currentSeason`: 0 summer, 1 winter, 2 spring, 3 autumn. |
| `factionsSortedByDescrStrat` | `factionStruct[]`<br />read-only | ⚠ The name is a misnomer: this is the TURN-ORDER list, not descr_strat order - it is what `getFactionByOrder(i)` indexes. 1-based. Kept for compatibility with scripts written against older versions. |
| `factionsSortedByID` | `factionStruct[]`<br />read-only | Factions by id, 1-BASED: add 1 to the faction id. Slots the campaign never filled are absent rather than nil-valued, so `#` on this table is not the faction count - use `numberOfFactions`. |
| `factionTurnID` | `int`<br />read/write | The TURN-ORDER SLOT of the faction whose turn it is - not its faction id. -1 between games. The write is refused: this and `currentFaction` are the two halves of one thing, and moving a turn means running the turn-init that closes the old faction's turn and opens the new one. |
| `fogOfWar` | `bool`<br />read/write | Whether fog of war is on. |
| `followMovement` | `bool`<br />read/write | Whether the camera follows character movement on AI turns. |
| `fortsNum` | `int`<br />read/write | How many forts stand on the map. A LOWER value removes forts for real, from the end of the list, through the engine's own removal path; a higher one is refused, because a fort needs a region, an owner and a position an integer cannot supply - use `factionStruct:createFortXY(x, y)` or `characterStruct:createFort()`. ⚠ A shrink that would have to remove a GARRISONED fort is refused outright rather than half-done, because removing one orphans the army inside it. |
| `FreeUpkeepForts` | `int`<br />read/write | Historical spelling of `freeUpkeepForts` - the same field. Kept for compatibility with scripts written against older versions. |
| `freeUpkeepForts` | `int`<br />read/write | How many units get free upkeep in a fort. descr_strat state, re-read by every upkeep pass, so writing it works from the next one. The permanent-fort figure beside it is a separate setting, not a mirror of this one. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `ignoreSpeedUp` | `bool`<br />read/write | Not implemented; reads false and the write is refused. Would be a global click-to-skip flag - skipping is now scoped to the single character whose animation was clicked. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isLoaded` | `bool`<br />read/write | Whether a world is actually open. This is the honest "is there a campaign" test - the campaign reference itself is never nil. The write is refused: it is the latch that says the world was opened and not yet closed, and saving, the strategy UI and the teardown all read it. |
| `isPaused` | `bool`<br />read/write | Whether the strategy map is paused. Context-sensitive: inside a battle this reads and writes the battle's pause. |
| `jihad` | `jihadStruct?`<br />read-only | The jihad slot, same deal as `crusade`. Medieval II only. |
| `marianReformsActive` | `bool`<br />read/write | Whether the Marian reforms have happened. Writable both ways: the flag is a LIVE gate that the recruitment pools, the settlement conditions and the senate rewards re-read every time they run, so clearing it puts the pre-Marian rosters back. Units already recruited stay. ⚠ Clearing it also lets the end-of-round test fire the reforms again - set `marianReformsDisabled` to stop that. |
| `marianReformsDisabled` | `bool`<br />read/write | Whether the Marian reforms are disabled for this campaign. descr_strat state, but re-read by the end-of-round test EVERY round, so writing it is the live veto on the reforms ever firing. |
| `mercPoolNum` | `int`<br />read-only | How many mercenary pools descr_mercenaries defined. Read-only. |
| `millisecondCount` | `int`<br />read/write | Strategy-map game time at the last AI tick, in milliseconds. Writable, but the clock is COUNTED in ticks - a value that is not a tick boundary is rounded to the nearest one and reads back as that. |
| `nightBattlesEnabled` | `bool`<br />read/write | Whether night battles are available. descr_strat state, re-read whenever a battle is offered, so writing it works. A battle already set up keeps the answer it was assembled with. |
| `numberOfFactions` | `int`<br />read/write | How many factions are in the turn order. The write is refused - it is a list length, and shortening it just makes every loop that trusts it walk off the end. |
| `numberOfHumanFactions` | `int`<br />read/write | How many factions a human controls. The write is refused - hand a faction over with `factionStruct.isPlayerControlled`, which keeps the player array in step. |
| `papalFaction` | `factionStruct?`<br />read/write | The papal faction. Medieval II only; reads nil and refuses writes in Rome, which has no papacy. |
| `parsingType` | `int`<br />read/write | What opened this world: 0 nothing, 1 a save, 2 a campaign, 3 a custom battle. ⚠ During normal play this reads 0 - the engine stamps it back to "nothing" the moment a world finishes opening, and a dozen live-play paths (character deaths, faction death, settlement mechanics) test it for 0 to decide whether the game is actually running. The write is refused for that reason: a non-zero value would switch all of them off until the next load. |
| `passedTurnsNum` | `int`<br />read/write | The same value as `turnNumber` - both names address the same member. Kept for compatibility with scripts written against older versions. |
| `PirateSpawnValue` | `float`<br />read/write | Historical spelling of `pirateSpawnValue` - the same field. Kept for compatibility with scripts written against older versions. |
| `pirateSpawnValue` | `float`<br />read/write | Pirate spawn rate - LOWER spawns more; the descr_strat default is 10. Writable, read live by the per-round pirate pass. Negative is refused. |
| `portsBuildingsNum` | `int`<br />read/write | How many port buildings stand on the map. The write is refused - it is a list length. A port belongs to a settlement and appears when its port building finishes. |
| `rebellingCharactersActive` | `bool`<br />read/write | Whether characters can rebel. Writable both ways - armies and settlements re-read it whenever they consider a rebellion. Characters that already rebelled stay rebels. |
| `restrictAutoResolve` | `int`<br />read/write | Non-zero greys out autoresolve in the pre-battle scroll. Medieval II only; reads 0 and refuses writes in Rome. |
| `roadsNum` | `int`<br />read/write | How many roads the road manager holds. The write is refused - it is a list length, and a road is a path between two settlements laid across real tiles. |
| `romeSettlement` | `settlementStruct?`<br />read/write | The settlement the engine treats as Rome. Writing it repoints the tracked pointer the win conditions and the papal machinery read. |
| `saveEnabled` | `int`<br />read/write | Non-zero allows saving. Medieval II only; reads 1 and refuses writes in Rome, which has no scriptable save lock. |
| `secondCount` | `float`<br />read/write | The same clock in seconds. Writable, rounded to a whole tick like `millisecondCount`. Negative is refused. |
| `settlementNum` | `int`<br />read-only | How many settlements exist in the campaign. Read-only. |
| `slaveFaction` | `factionStruct?`<br />read-only | The rebel/slave faction every unowned settlement, brigand and pirate belongs to. Read-only. |
| `slaveFactionID` | `int`<br />read/write | The slave faction's id, or -1 when the campaign has none. The write is refused - repointing it mid-campaign orphans everything that was created as a slave. |
| `speedUp` | `bool`<br />read/write | The sticky campaign speed-up (the SPACE toggle) - it accelerates a drawn campaign rather than skipping it. |
| `startDate` | `float`<br />read/write | The year the campaign started. |
| `startSeason` | `int`<br />read/write | The season the campaign started. Same numbering as `currentSeason`: 0 summer, 1 winter, 2 spring, 3 autumn. |
| `tickCount` | `int`<br />read/write | How many strategy-map AI ticks have been processed. Writable: the tick, millisecond and second counts are ONE clock and writing any of them moves all three, so a save/load reproduces what you wrote. |
| `timeOfDay` | `float`<br />read/write | The battle's start hour, which is what the weather period and the lighting environment were resolved from, and what decides whether a battle counts as a night battle. Writable between battles, 0-24; refused while a battle is running, because there the weather is driving this clock itself. The battle setup re-stamps it from `currentTimeInBattle`, which is the value to set to choose the hour a battle OPENS at. |
| `timescale` | `float`<br />read/write | Years per turn, from descr_strat. Medieval II only - Rome's turn is always half a year, and there the write is refused. Writable in Medieval II and it takes effect at once: the calendar re-reads it for every date-to-turn conversion and the event manager multiplies by it as it schedules the NEXT event. Must be above 0 - the calendar divides by it. |
| `turnNumber` | `int`<br />read/write | How many turns the campaign has taken. Writable FORWARD ONLY: half the campaign keeps a snapshot of this and subtracts it later with unsigned arithmetic - the senate's eviction expiry, the crusade join window, the AI history rings - so lowering it is refused. The calendar does not move with it; set `currentDate` too if the date matters. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `watchTowerNum` | `int`<br />read/write | How many watchtowers stand on the map. A LOWER value removes watchtowers for real, from the end of the list, through the engine's own removal path - the same one an army capturing a tower uses. A higher one is refused: a watchtower needs a settlement and a tile an integer cannot supply, so use `factionStruct:createWatchtower(x, y)`. |
| `watchtowersNum` | `int`<br />read/write | Historical spelling of `watchTowerNum` - the same count, and the same shrink-only write. Kept for compatibility with scripts written against older versions. |
| `weather` | `weatherData?`<br />read-only | The live weather block - fog range, wind strength, rain type and level. Read-only - there is one weather object and nothing to point it at. |
| `windSpeed` | `float`<br />read/write | Current wind speed. Writable, and it also rebuilds the wind velocity the particle and cloth systems read - but the value only holds until the next gust re-rolls it (up to 25 battle-seconds). The engine's own range runs 0 (calm) to about 28 (storm). |

## Methods

### addCharacterCas

```
campaignStruct:addCharacterCas(skeleton: string, caspath: string, shadowcaspath: string, typename: string, texturepath: string, scale: float) -> bool
```

Register a new strategy-map character model, under a name that descr_character.txt or `character:setCharacterModel` can then use. ⚠ Called with a DOT. The same function as `stratmap.objects.addCharacterCas`.

| Parameter | Type | Description |
| --- | --- | --- |
| `skeleton` | `string` | the strat animation set, e.g. "strat_named_with_army". |
| `caspath` | `string` | path to the model .cas. |
| `shadowcaspath` | `string` | path to the shadow .cas. |
| `typename` | `string` | the new model's name. |
| `texturepath` | `string` | path to the .tga. |
| `scale` | `float` | model scale; must be positive. |

**Returns** `bool` — true when everything loaded and the name was free.

### checkDipStance

```
campaignStruct:checkDipStance(checkType: int, fac1: factionStruct, fac2: factionStruct) -> bool
```

Test one diplomatic relation between two factions.

| Parameter | Type | Description |
| --- | --- | --- |
| `checkType` | `int` | a `dipRelType` value. |
| `fac1` | `factionStruct` |  |
| `fac2` | `factionStruct` |  |

**Returns** `bool` — false for an unknown relation or a dead reference.

### execScriptEvent

```
campaignStruct:execScriptEvent(name: string, eventType: string, xCoord: int, yCoord: int, scale: int, movie: string) -> bool
```

Fire a disaster immediately at a tile. ⚠ Called with a DOT.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | the specific event inside the category; "" for the category itself. |
| `eventType` | `string` | earthquake, flood, horde, storm, volcano, dustbowl, locusts, famine, plague, riot or fire. `historic` is NOT one here - use `historicEvent`. |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |
| `scale` | `int` | 1 or more; the engine's default is 4. |
| `movie` | `string` | "" for none. Medieval II only. |

**Returns** `bool` — false for an unknown type or an off-map tile.

### getCampaignPath

```
campaignStruct:getCampaignPath() -> string
```

The descr_strat this world was opened from.

**Returns** `string` — "" before a world is open.

### getCharacterByLabel

```
campaignStruct:getCharacterByLabel(label: string) -> characterRecord?
```

Find a character record anywhere in the campaign by its script label. Records belonging to dead factions are searched too. Rome's records carry no labels, so it always reads nil there.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | the label from descr_strat or spawn_army. |

**Returns** `characterRecord?` — nil when no record carries that label.

### getFaction

```
campaignStruct:getFaction(name: string) -> factionStruct?
```

A faction by its internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | e.g. "england". |

**Returns** `factionStruct?` — nil for an unknown name.

### getFactionByID

```
campaignStruct:getFactionByID(factionID: int) -> factionStruct?
```

A faction by faction id.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `factionStruct?` — nil for an out-of-range id or a slot this campaign never filled.

### getFactionByOrder

```
campaignStruct:getFactionByOrder(index: int) -> factionStruct?
```

A faction by turn-order index, 0-based. The right way to iterate every faction on the map.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. numberOfFactions-1. |

**Returns** `factionStruct?` — nil when the index is out of range.

### getFactionDiplomacy

```
campaignStruct:getFactionDiplomacy(factionIDOne: int, factionIDTwo: int) -> factionDiplomacy?
```

The diplomacy record one faction keeps about another. DIRECTED: (a, b) is what A thinks of B, and the engine keeps both halves separately, so read both if you want the symmetric picture.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionIDOne` | `int` | whose opinion. |
| `factionIDTwo` | `int` | about whom. |

**Returns** `factionDiplomacy?` — nil when either id is out of range.

### getFort

```
campaignStruct:getFort(index: int) -> fortStruct?
```

A fort by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. fortsNum-1. |

**Returns** `fortStruct?` — nil when the index is out of range.

### getMercPool

```
campaignStruct:getMercPool(index: int) -> mercPool?
```

A mercenary pool by index, 0-based. A region's own pool is also reachable through `regionStruct.mercPool`.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. mercPoolNum-1. |

**Returns** `mercPool?` — nil when the index is out of range.

### getMercPoolByName

```
campaignStruct:getMercPoolByName(name: string) -> mercPool?
```

A mercenary pool by its descr_mercenaries name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | e.g. "mercpool1". |

**Returns** `mercPool?` — nil for an unknown name.

### getNumberOfMarriages

```
campaignStruct:getNumberOfMarriages(factionIDOne: int, factionIDTwo: int) -> int
```

How many inter-faction marriages the two factions have made. Medieval II only; reads 0 in Rome, which has no marriage matrix.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionIDOne` | `int` |  |
| `factionIDTwo` | `int` |  |

**Returns** `int`

### getPlayerFaction

```
campaignStruct:getPlayerFaction(index: int) -> factionStruct?
```

A human-controlled faction by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. numberOfHumanFactions-1. |

**Returns** `factionStruct?` — nil when the index is out of range.

### getPort

```
campaignStruct:getPort(index: int) -> portStruct?
```

A port building by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. portsBuildingsNum-1. |

**Returns** `portStruct?` — nil when the index is out of range.

### getRoad

```
campaignStruct:getRoad(index: int) -> roadStruct?
```

A road by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. roadsNum-1. |

**Returns** `roadStruct?` — nil when the index is out of range.

### getSettlement

```
campaignStruct:getSettlement(index: int) -> settlementStruct?
```

A settlement by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. settlementNum-1. |

**Returns** `settlementStruct?` — nil when the index is out of range.

### getSettlementByName

```
campaignStruct:getSettlementByName(name: string) -> settlementStruct?
```

A settlement by its INTERNAL name - the descr_strat token, not the renamable display name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | e.g. "London". |

**Returns** `settlementStruct?` — nil for an unknown name.

### GetUnitSize

```
campaignStruct:GetUnitSize() -> int
```

**Deprecated.** getUnitSize

Historical spelling of `getUnitSize`. ⚠ Called with a DOT, like the new name. Kept for compatibility with scripts written against older versions.

**Returns** `int`

### getUnitSize

```
campaignStruct:getUnitSize() -> int
```

The unit-size preference: 0 small, 1 normal, 2 large, 3 huge. ⚠ Called with a DOT - `campaign.getUnitSize()` - it takes no subject.

**Returns** `int`

### getWatchTower

```
campaignStruct:getWatchTower(index: int) -> watchtowerStruct?
```

A watchtower by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. watchTowerNum-1. |

**Returns** `watchtowerStruct?` — nil when the index is out of range.

### historicEvent

```
campaignStruct:historicEvent(eventName: string, title: string, body: string, isChoice: bool, xCoord: int, yCoord: int, factions: array) -> bool
```

Raise an event message with a title and body you supply. ⚠ Called with a DOT. `eventName` is the event PICTURE and the counter key, not a historic_events.txt entry - the title and body are used verbatim.

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `string` | picture name; also the event counter that is bumped. |
| `title` | `string` |  |
| `body` | `string` |  |
| `isChoice` | `bool` | optional; adds accept/decline buttons that bump &lt;eventName>_accepted / _declined. Medieval II only. |
| `xCoord` | `int` | optional, -1 to disable. Medieval II only. |
| `yCoord` | `int` | optional, -1 to disable. Medieval II only. |
| `factions` | `array` | optional list of faction internal names; everybody when omitted. |

**Returns** `bool` — false when both title and body are empty.

### isExistingFaction

```
campaignStruct:isExistingFaction(factionID: int) -> bool
```

Whether a faction id is present in this campaign at all.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### isPlayableFaction

```
campaignStruct:isPlayableFaction(factionID: int) -> bool
```

Whether a faction id is one a human is allowed to pick in this campaign.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### isPlayerFaction

```
campaignStruct:isPlayerFaction(factionID: int) -> bool
```

Whether a faction id is currently human-controlled.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### setDipStance

```
campaignStruct:setDipStance(relType: int, fac1: factionStruct, fac2: factionStruct) -> bool
```

Set one diplomatic relation between two factions. ⚠ `dipRelType.trade` TOGGLES trade rights rather than setting them, so calling it twice puts you back where you started. Asking for the stance the two factions are already at is a no-op success.

| Parameter | Type | Description |
| --- | --- | --- |
| `relType` | `int` | a `dipRelType` value. |
| `fac1` | `factionStruct` |  |
| `fac2` | `factionStruct` |  |

**Returns** `bool` — whether it was applied. War can be refused by the engine when an alliance stands in the way.

### setPlayableFaction

```
campaignStruct:setPlayableFaction(factionID: int, set: bool) -> bool
```

Add or remove a faction from the set a human may pick. ⚠ Takes a faction ID, not a faction, like its readers do. This is the new-campaign faction select's list; it does not hand anyone a faction mid-game.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |
| `set` | `bool` | True to make it playable. |

**Returns** `bool` — False for an out-of-range id.

### switchFactionOrder

```
campaignStruct:switchFactionOrder(fac1: factionStruct, fac2: factionStruct) -> bool
```

Swap two factions' places in the turn order. ⚠ Takes factions, not ids. If one of them is the faction currently taking its turn, the turn pointer moves with it.

| Parameter | Type | Description |
| --- | --- | --- |
| `fac1` | `factionStruct` |  |
| `fac2` | `factionStruct` |  |

**Returns** `bool` — False for a dead or null faction reference.

### worldwideAncillaryExists

```
campaignStruct:worldwideAncillaryExists(ancName: string) -> characterRecord?
```

The first character record anywhere in the campaign holding a named ancillary, or nil. Walks the RECORD lists, so it also finds off-map, retired and dead holders.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancName` | `string` | the ancillary's internal name. |

**Returns** `characterRecord?` — nil when nobody holds it.
