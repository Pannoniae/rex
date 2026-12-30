---
title: "Campaign"
description: "The campaign - the singleton the whole strategy game hangs off."
slug: modders/scripting/reference/squirrel/campaign
titleCaseHeadings: false
---

The campaign - the singleton the whole strategy game hangs off. There is exactly one and it exists for the whole process, so this reference never goes stale; `isOpen` is the honest "is a campaign running" test.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `brigandSpawnValue` | `float`<br />read/write | Brigand spawn rate - LOWER spawns more; the descr_strat default is 10. Must be above 0: the spawn chance divides by it. |
| `college` | `CollegeOfCardinals?`<br />read-only | The College of Cardinals. Medieval II only, and null even there until a campaign with a papal faction has opened. |
| `constantinopleSettlement` | `Settlement?`<br />read/write | The settlement the engine treats as Constantinople. |
| `crusade` | `Crusade?`<br />read-only | The campaign's crusade slot. There is exactly one and it always exists - a crusade that is not running has no target. Medieval II only. |
| `currentFaction` | `Faction?`<br />read-only | The faction whose turn it is. Read-only: the turn faction, its slot index and the turn bookkeeping only move together. |
| `daysInBattle` | `int`<br />read/write | Days elapsed in the current battle. Total battle time is daysInBattle*24 + timeInBattle. Writing it regenerates the sun and moon positions. |
| `endSeason` | `int`<br />read/write | The season the campaign ends. |
| `endYear` | `float`<br />read/write | The year the campaign ends. |
| `factionCount` | `int`<br />read-only | How many factions are in the turn order. |
| `factionIdLimit` | `int`<br />read-only | One past the largest legal faction id. NOT the same as factionCount - ids are a fixed space, the turn order shrinks as factions die. |
| `factionTurnIndex` | `int`<br />read-only | The turn-order slot of the faction whose turn it is, or -1 between games. |
| `fogOfWar` | `bool`<br />read/write | Whether fog of war is on. |
| `followMovement` | `bool`<br />read/write | Whether the camera follows character movement on AI turns. |
| `fortCount` | `int`<br />read-only | How many forts stand on the map. |
| `freeUpkeepForts` | `int`<br />read/write | How many units get free upkeep in a fort. Re-read by every upkeep pass, so a write lands on the next one. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `humanFactionCount` | `int`<br />read-only | How many factions a human controls. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isOpen` | `bool`<br />read-only | Whether a world is actually open. |
| `isPaused` | `bool`<br />read/write | Whether the strategy map is paused. Context-sensitive: inside a battle this is the battle's pause. |
| `jihad` | `Jihad?`<br />read-only | The campaign's jihad slot. Medieval II only. |
| `marianReformsActive` | `bool`<br />read/write | Whether the Marian reforms have happened. A live gate, not a record: the recruitment pools and the settlement conditions re-read it, so clearing it puts the pre-Marian rosters back and lets the end-of-round test fire the reforms again. Set `marianReformsDisabled` to stop that. |
| `marianReformsDisabled` | `bool`<br />read/write | Whether the Marian reforms are disabled for this campaign. descr_strat state, but re-read by the end-of-round test every round - so writing it is the live veto on the reforms ever firing. |
| `mercPoolCount` | `int`<br />read-only | How many mercenary pools descr_mercenaries defined. There is no pool reference type yet. |
| `millisecondCount` | `int`<br />read/write | Strategy-map game time at the last AI tick, in milliseconds. Rounded to a whole tick on a write, because the clock is counted in ticks. |
| `nightBattlesEnabled` | `bool`<br />read/write | Whether night battles are available. Re-read whenever a battle is offered; a battle already set up keeps the answer it was assembled with. |
| `papalFaction` | `Faction?`<br />read/write | The papal faction. Medieval II only; null in Rome. |
| `parsingType` | `int`<br />read-only | What opened this world: 0 nothing, 1 a save, 2 a campaign, 3 a custom battle. ⚠ During normal play this reads 0 - the engine stamps it back to "nothing" as soon as a world finishes opening, and live-play paths test it for 0 to decide whether the game is actually running. Read-only for that reason. |
| `path` | `string`<br />read-only | The descr_strat this world was opened from. |
| `pirateSpawnValue` | `float`<br />read/write | Pirate spawn rate - LOWER spawns more; the descr_strat default is 10. |
| `portCount` | `int`<br />read-only | How many port buildings stand on the map. There is no port reference type yet, so they cannot be indexed. |
| `radarOverlayTexture` | `int`<br />read-only | The POLITICAL overlay - region colours and fog, the layer that actually changes. It is baked into a sub-rect of a shared atlas, so pair this with radarOverlayRect and draw it with UI.textureRect. -1 before the first bake. |
| `radarReady` | `bool`<br />read-only | Whether that backdrop handle is real yet. |
| `radarRestricted` | `bool`<br />read-only | Whether restrict_strat_radar is in force - the native HUD then covers the radar's west, the undiscovered New World. Always false on Rome, which has no such flag. |
| `radarTexture` | `int`<br />read-only | The campaign radar's BACKDROP as an engine texture handle, for UI.imageFromTexture. That is radar_map2.tga on a page of its own - static campaign art, no politics and no fog. -1 outside a campaign or when the map ships none. |
| `rebellingCharactersActive` | `bool`<br />read/write | Whether characters can rebel. A live gate both ways; characters that already rebelled stay rebels. |
| `restrictAutoResolve` | `int`<br />read/write | Non-zero greys out autoresolve in the pre-battle scroll. Medieval II only. |
| `roadCount` | `int`<br />read-only | How many roads the road manager holds. There is no road reference type yet. |
| `romeSettlement` | `Settlement?`<br />read/write | The settlement the engine treats as Rome. |
| `saveEnabled` | `int`<br />read/write | Non-zero allows saving. Medieval II only; reads 1 in Rome. |
| `season` | `int`<br />read/write | The current season: 0 winter, 1 spring, 2 summer, 3 autumn. ⚠ Four seasons, and a campaign may run any number of turns per year - retail Medieval II had two, so a script written against the two-season numbering has to be re-read. |
| `secondCount` | `float`<br />read/write | The same clock in seconds, rounded to a whole tick on a write. |
| `settlementCount` | `int`<br />read-only | How many settlements exist in the campaign. |
| `slaveFaction` | `Faction?`<br />read-only | The rebel faction every unowned settlement, brigand and pirate belongs to. |
| `slaveFactionId` | `int`<br />read-only | The rebel faction's id, or -1 when the campaign has none. Read-only: repointing it orphans everything that was created as a slave. |
| `speedUp` | `bool`<br />read/write | The sticky campaign speed-up - it accelerates a drawn campaign rather than skipping it. |
| `startSeason` | `int`<br />read/write | The season the campaign started. |
| `startYear` | `float`<br />read/write | The year the campaign started. |
| `tickCount` | `int`<br />read/write | Strategy-map AI ticks processed so far. The tick, millisecond and second counts are ONE clock: writing any of them moves all three. |
| `timeInBattle` | `float`<br />read/write | Hours into the current battle day, 0-24. |
| `timeOfDay` | `float`<br />read/write | The battle's start hour, which is what the weather period, the lighting environment and "is this a night battle" were resolved from. Writable 0-24 between battles; refused while one is running. The battle setup re-stamps it from `timeInBattle`. |
| `timescale` | `float`<br />read/write | Years per turn, from descr_strat. Medieval II only; 0 in Rome, which refuses the write. Must stay above 0 - the calendar divides by it - and it takes effect on the next date conversion and the next scheduled event. |
| `turnNumber` | `int`<br />read/write | How many turns the campaign has taken. Writable FORWARD only - half the campaign keeps a snapshot of it and subtracts it later with unsigned arithmetic. The calendar does not move with it; set `year` too if the date matters. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `watchtowerCount` | `int`<br />read-only | How many watchtowers stand on the map. There is no watchtower reference type yet, so they cannot be indexed. |
| `weather` | `Weather?`<br />read-only | The live weather block. |
| `windSpeed` | `float`<br />read/write | Current wind speed. Writable - it rebuilds the wind velocity too - but only holds until the next gust re-rolls it. |
| `winnerFactionId` | `int`<br />read/write | The faction id that won, or the invalid-faction value. Writing it RECORDS a winner; it does not end the campaign. Medieval II only. |
| `year` | `float`<br />read/write | The current year. Writing it moves the calendar and NOT the turn counter. |

## Methods

### battleDifficultyOf

```
Campaign.battleDifficultyOf(factionId: int) -> int?
```

A faction's battle difficulty.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `int?` — null for an out-of-range id.

### campaignDifficultyOf

```
Campaign.campaignDifficultyOf(factionId: int) -> int?
```

A faction's campaign difficulty.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `int?` — null for an out-of-range id.

### checkStance

```
Campaign.checkStance(relation: int, first: Faction, second: Faction) -> bool
```

Test one diplomatic relation between two factions.

| Parameter | Type | Description |
| --- | --- | --- |
| `relation` | `int` | a DiplomaticRelation value. |
| `first` | `Faction` |  |
| `second` | `Faction` |  |

**Returns** `bool`

### counters

```
Campaign.counters() -> string
```

Every live campaign-script counter as text, one "name = value" per line.

**Returns** `string` — One line per counter.

### current

```
Campaign.current() -> Campaign
```

The campaign singleton. Callable on the class as Campaign.current(); check isOpen before reading running campaign state.

**Returns** `Campaign` — The existing campaign reference.

### diplomacyWith

```
Campaign.diplomacyWith(firstFactionId: int, secondFactionId: int) -> FactionDiplomacy?
```

What one faction thinks of another. Directed: the engine keeps both halves separately.

| Parameter | Type | Description |
| --- | --- | --- |
| `firstFactionId` | `int` | whose opinion. |
| `secondFactionId` | `int` | about whom. |

**Returns** `FactionDiplomacy?` — null when either id is out of range.

### factionById

```
Campaign.factionById(factionId: int) -> Faction?
```

A faction by id.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `Faction?` — null for an out-of-range id or a slot this campaign never filled.

### factionByName

```
Campaign.factionByName(name: string) -> Faction?
```

A faction by internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | e.g. "england". |

**Returns** `Faction?` — null for an unknown name.

### factionByOrder

```
Campaign.factionByOrder(index: int) -> Faction?
```

A faction by turn-order index, 0-based. The right way to walk every faction on the map.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. factionCount-1. |

**Returns** `Faction?` — null when out of range.

### findAncillaryHolder

```
Campaign.findAncillaryHolder(ancillaryName: string) -> CharacterRecord?
```

The first character record anywhere in the campaign holding a named ancillary, including off-map, retired and dead holders.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillaryName` | `string` |  |

**Returns** `CharacterRecord?`

### findCharacterByLabel

```
Campaign.findCharacterByLabel(label: string) -> CharacterRecord?
```

Find a character record anywhere in the campaign by script label, including in dead factions. Rome's records carry no labels, so it always reads null there.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |

**Returns** `CharacterRecord?`

### fireDisaster

```
Campaign.fireDisaster(name: string, eventType: string, x: int, y: int, scale: int, movie: string) -> bool
```

Fire a disaster immediately at a tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | the specific event inside the category; "" for the category. |
| `eventType` | `string` | earthquake, flood, horde, storm, volcano, dustbowl, locusts, famine, plague, riot or fire. |
| `x` | `int` |  |
| `y` | `int` |  |
| `scale` | `int` | optional; 1 or more, the engine default is 4. |
| `movie` | `string` | optional. Medieval II only. |

**Returns** `bool` — false for an unknown type or an off-map tile.

### fort

```
Campaign.fort(index: int) -> Fort?
```

A fort by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. fortCount-1. |

**Returns** `Fort?` — null when out of range.

### getCounter

```
Campaign.getCounter(name: string) -> int?
```

Read a campaign-script counter (declare_counter / set_counter / inc_counter). Null when the counter was never declared - which is NOT the same as one sitting at 0.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The counter name. |

**Returns** `int?` — The counter value, or null.

### getEventCounter

```
Campaign.getEventCounter(name: string) -> int?
```

Read an EVENT counter (set_event_counter - the store historic events and monitors bump), which is a separate namespace from the script counters getCounter reads. Null when it does not exist, which the engine's own read cannot tell from a counter sitting at 0.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The counter name. |

**Returns** `int?` — The counter value, or null.

### isExistingFaction

```
Campaign.isExistingFaction(factionId: int) -> bool
```

Whether this faction id is present in the campaign at all.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### isForeverWar

```
Campaign.isForeverWar(first: Faction, second: Faction) -> bool
```

Whether an unordered faction pair is permanently locked at war.

| Parameter | Type | Description |
| --- | --- | --- |
| `first` | `Faction` |  |
| `second` | `Faction` |  |

**Returns** `bool` — false for null, identical, or unlocked factions.

### isPlayableFaction

```
Campaign.isPlayableFaction(factionId: int) -> bool
```

Whether a human is allowed to pick this faction id.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### isPlayerFaction

```
Campaign.isPlayerFaction(factionId: int) -> bool
```

Whether a human currently controls this faction id.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### isValid

```
Campaign.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### marriageCount

```
Campaign.marriageCount(firstFactionId: int, secondFactionId: int) -> int
```

How many inter-faction marriages the two factions have made. Medieval II only; 0 in Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `firstFactionId` | `int` |  |
| `secondFactionId` | `int` |  |

**Returns** `int`

### mercPool

```
Campaign.mercPool(index: int) -> MercenaryPool?
```

A mercenary pool by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. mercPoolCount-1. |

**Returns** `MercenaryPool?` — null when out of range.

### mercPoolByName

```
Campaign.mercPoolByName(name: string) -> MercenaryPool?
```

A mercenary pool by its descr_mercenaries name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |

**Returns** `MercenaryPool?` — null for an unknown name.

### playerFaction

```
Campaign.playerFaction(index: int) -> Faction?
```

A human-controlled faction by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. humanFactionCount-1. |

**Returns** `Faction?` — null when out of range.

### port

```
Campaign.port(index: int) -> Port?
```

A port building by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. portCount-1. |

**Returns** `Port?` — null when out of range.

### radarBake

```
Campaign.radarBake() -> bool
```

Bake the political overlay now. The native radar does this from its own render(), which does not run while its HUD is out of focus - so a script HUD must call this or the overlay freezes at whatever it last was. Cheap when nothing is dirty.

**Returns** `bool` — False outside a campaign.

### radarOverlayRect

```
Campaign.radarOverlayRect() -> table?
```

Where in that atlas page the overlay sits, as { x, y, w, h } in texels.

**Returns** `table?` — null before the first bake.

### raiseEvent

```
Campaign.raiseEvent(name: string, title: string, body: string, isChoice: bool, x: int, y: int, factionIds: array) -> bool
```

Raise an event message with a title and body you supply. `name` is the event PICTURE and the counter key, not a historic_events.txt entry.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | picture name; also the counter that is bumped. |
| `title` | `string` |  |
| `body` | `string` |  |
| `isChoice` | `bool` | optional; adds accept/decline buttons that bump &lt;name>_accepted / _declined. Medieval II only. |
| `x` | `int` | optional, -1 for no map position. Medieval II only. |
| `y` | `int` | optional. Medieval II only. |
| `factionIds` | `array` | optional list of faction ids; everybody when omitted. |

**Returns** `bool` — false when both title and body are empty.

### road

```
Campaign.road(index: int) -> Road?
```

A road by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. roadCount-1. |

**Returns** `Road?` — null when out of range.

### setBattleDifficultyOf

```
Campaign.setBattleDifficultyOf(factionId: int, difficulty: int) -> bool
```

Set a faction's battle difficulty. The value is copied into an army as a battle is assembled, so a write lands on the NEXT battle and cannot change the rules of one already running.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |
| `difficulty` | `int` | a DIFFICULTY value. |

**Returns** `bool` — false for an out-of-range id or difficulty.

### setCampaignDifficultyOf

```
Campaign.setCampaignDifficultyOf(factionId: int, difficulty: int) -> bool
```

Set a faction's campaign difficulty.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |
| `difficulty` | `int` | a DIFFICULTY value. |

**Returns** `bool` — false for an out-of-range id or difficulty.

### setCounter

```
Campaign.setCounter(name: string, value: int) -> bool
```

Write a campaign-script counter, declaring it first if it is new - the same path set_counter takes in a campaign script, so monitors watching it fire as normal. False when there is no campaign scope.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The counter name. |
| `value` | `int` | The new value. |

**Returns** `bool` — True if it was written.

### setEventCounter

```
Campaign.setEventCounter(name: string, value: int) -> bool
```

Write an EVENT counter, creating it if new - the same path set_event_counter takes in a campaign script, so the monitors watching it wake as normal.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The counter name. |
| `value` | `int` | The new value. |

**Returns** `bool` — True if it was written.

### setForeverWar

```
Campaign.setForeverWar(first: Faction, second: Faction, enabled: bool) -> bool
```

Enable or disable a permanent war lock for an unordered faction pair. Enabling declares war immediately when both factions are alive. Disabling removes only the lock and leaves the current war active.

The lock deliberately overrides the engine's own war guards: in Rome it puts two Roman factions at war before the civil war, and in Medieval II it puts an AI Pope at war with a co-religionist - which also triggers the Papacy's excommunication of that faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `first` | `Faction` |  |
| `second` | `Faction` |  |
| `enabled` | `bool` |  |

**Returns** `bool` — false for null or identical factions, or if war could not be declared.

### setStance

```
Campaign.setStance(relation: int, first: Faction, second: Faction) -> bool
```

Set one diplomatic relation. ⚠ `trade` TOGGLES rather than sets, so calling it twice puts you back where you started. Asking for the stance the two are already at is a no-op success.

| Parameter | Type | Description |
| --- | --- | --- |
| `relation` | `int` | a DiplomaticRelation value. |
| `first` | `Faction` |  |
| `second` | `Faction` |  |

**Returns** `bool` — false when the engine refused - war can be blocked by an alliance.

### settlement

```
Campaign.settlement(index: int) -> Settlement?
```

A settlement by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. settlementCount-1. |

**Returns** `Settlement?` — null when out of range.

### settlementByName

```
Campaign.settlementByName(name: string) -> Settlement?
```

A settlement by its INTERNAL name - the descr_strat token, not the renamable display name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |

**Returns** `Settlement?` — null for an unknown name.

### unitSize

```
Campaign.unitSize() -> int
```

The unit-size preference: 0 small, 1 normal, 2 large, 3 huge. A process preference, not campaign state.

**Returns** `int`

### watchtower

```
Campaign.watchtower(index: int) -> Watchtower?
```

A watchtower by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. watchtowerCount-1. |

**Returns** `Watchtower?` — null when out of range.
