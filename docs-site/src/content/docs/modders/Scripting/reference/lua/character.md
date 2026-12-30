---
title: "character"
description: "A character as it exists on the strategy map: a general, an agent, a family member who is on the map right now."
slug: modders/scripting/reference/lua/character
titleCaseHeadings: false
---

A character as it exists on the strategy map: a general, an agent, a family member who is on the map right now. Dead characters, wives, children and off-map characters do NOT have one of these - they have a `characterRecord`, which this type reaches through `.characterRecord`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ability` | `string`<br />read/write | The hero ability from descr_hero_abilities.xml, or "" for none. Medieval II only; reads "" and refuses writes in Rome. |
| `actionType` | `int`<br />read/write | The action the character is currently set to perform, as a characterAction enum value. |
| `ambushState` | `int`<br />read/write | ⚠ The name is a misnomer: this is the same member as `actionType`, and has never been an ambush flag. Kept for compatibility with scripts written against older versions. Compare it against characterAction.ambush if that is what you meant. |
| `army` | `armyStruct`<br />read/write | The stack this character COMMANDS, or nil. Writing attaches the character as that stack's general; writing nil detaches. |
| `armyLeaded` | `armyStruct`<br />read/write | The same value as `army` - both names address the same member. Kept for compatibility with scripts written against older versions. |
| `armyNotLeaded` | `armyStruct`<br />read/write | The same value as `visitingArmy` - both names address the same member. Kept for compatibility with scripts written against older versions. |
| `blockedPort` | `portStruct?`<br />read/write | The port this admiral is blockading, or nil. The blockade lives on his fleet, so this is the same field `armyStruct.blockedPort` is, and writing it starts or lifts the blockade on both sides. |
| `bodyguards` | `unit`<br />read/write | The character's bodyguard unit. Writing only works on a character that has none - replacing a live bodyguard is the engine's own swap, which creates the replacement itself. |
| `characterRecord` | `characterRecord`<br />read/write | The persistent record behind this character: names, traits, ancillaries, attributes, family. Read-only - the write is refused, because the link is a reference bound when the character was created. |
| `characterType` | `int`<br />read/write | The characterType enum value. Writing it re-points the character at a different descr_character row, which also swaps the strategy models, the portraits and the permitted action list. Rome can only promote to a named character. |
| `crusade` | `crusadeStruct`<br />read-only | The crusade this character has joined, or nil. Medieval II only. Note that a character on a JIHAD reads nil here and non-nil on `jihad` - the engine hangs both off one pointer, so the two rows test the type. |
| `crusadeNoProgressTurns` | `int`<br />read/write | How many turns this crusader has made no progress towards the target - the number the crusade disband penalty is keyed on. Writable: the once-per-turn crusade update is run out of the way first, so the written value stands for the rest of the turn. Medieval II only. |
| `currentTurn` | `int`<br />read/write | The turn on which the crusade progress accounting last ran - the once-per-turn guard inside the crusade update. Writable: moving it back makes the accounting run again this turn, moving it forward skips it. Medieval II only. |
| `distanceToCrusadeTarget` | `float`<br />read/write | Tiles between this character and its crusade target, computed now from the two positions. Read-only, and genuinely so: nothing stores it, so there is nothing to write - move the character or the crusade's target. The ten-turn history array of the same name is a different quantity, and the penalty it drives is reachable through `crusadeNoProgressTurns` and `noCrusadeProgressThisTurn`. Medieval II only. |
| `dockedPort` | `portStruct?`<br />read/write | The port this admiral is docked in, or nil. Writing it is the whole operation the engine performs on arrival: the fleet is put on that port's dock tile, whatever was moored there is turned out, and this one moors. Writing nil casts off without moving. Refused unless the character commands a fleet of its own, is not shut in a settlement, and the port belongs to its faction - a fleet blockades a foreign port, see `blockedPort`. |
| `faction` | `factionStruct`<br />read-only | The faction this character currently belongs to. |
| `fort` | `fortStruct`<br />read-only | The fort standing on this character's tile, or nil. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasEopOrders` | `bool`<br />read/write | The "a script gave this character an order" flag. Not implemented: it is a write-only marker inside EOP's replacement campaign AI, which this engine does not run, so it reads false and the write is refused. To keep your own: store the character reference as a VALUE in the `persistent` table (`persistent.myMod.ordered = [charA, charB]`), which re-resolves across a save. Do NOT use a reference as a table KEY - a reference has no stable identity across a save and the entry is dropped when one is written. The engine's own pattern for per-object state is a numeric key, which is what `settlementStruct.savedData` uses. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `inEnemyTerritory` | `bool`<br />read/write | Whether the character is standing in a region owned by someone it is at war with. Asked of the map live, and read-only for that reason: it is a question about who owns the tile and who you are at war with, and there is no field behind it. (The character's own flag of that name is written once at creation and never updated, in both games, so writing it would change nothing this reads.) Move the character, or change the stance. |
| `inEnemyZOC` | `bool`<br />read/write | Whether this character entered an enemy zone of control this turn and therefore cannot move out of it again. |
| `infiniteMovePoints` | `bool`<br />read/write | Stop this character spending movement points. Reads and writes properly now - the engine had no getter for the flag and this used to answer false for everyone. |
| `isMarkedToKill` | `bool`<br />read/write | Historical spelling of `markedForDeath` - the same flag. Kept for compatibility with scripts written against older versions. |
| `isPlagued` | `bool`<br />read/write | Whether this character is carrying the plague. Writing true infects it properly (flag AND duration); writing false cures it the same way the engine does when the illness runs its course. ⚠ a character shut in a plagued settlement catches it again on the next garrison update. |
| `jihad` | `jihadStruct`<br />read-only | The jihad this character has joined, or nil. Medieval II only. |
| `markedForDeath` | `bool`<br />read/write | Whether this character is queued to die on the next faction sweep - the way to tell that someone died before the engine has caught up, e.g. in a post-battle handler. Writing true is what `kill` does. |
| `movePoints` | `float`<br />read/write | The movement points actually available for a step, which is the minimum over the character and everything travelling with it. Writing sets the character's pool and mirrors it onto the bodyguard unit. A queued multi-turn move is re-planned from the new value, so its move line and the leg walked at end turn follow the write; the order is dropped if the destination can no longer be reached. |
| `movePointsArmy` | `float`<br />read/write | The pool including the stack. Writable through the engine's own override, the one the floating general uses. Recomputed as the minimum over the character and everything travelling with it after every action, so the written value holds until the stack next does something - write it from a pre-move handler. Writing re-plans a queued multi-turn move as `movePoints` does. |
| `movePointsCharacter` | `float`<br />read/write | The character's own remaining movement points, before the army takes the minimum. Writing re-plans a queued multi-turn move as `movePoints` does. |
| `movePointsMax` | `float`<br />read/write | Historical name of `movePointsMaxCharacter`: the character's own per-turn maximum, not the stack's. Kept for compatibility with scripts written against older versions. |
| `movePointsMaxArmy` | `float`<br />read/write | The per-turn maximum including the stack. Writable on the same terms as `movePointsMaxCharacter`: rebuilt after every action. The legs of a queued multi-turn move after this turn's are cut from it, so writing re-plans the move. |
| `movePointsMaxCharacter` | `float`<br />read/write | How many movement points this character gets at the start of a turn. Writable, but rebuilt from the bodyguard unit, the slowest unit of the stack or descr_character at the end of every action - for a lasting change write `characterRecord.movementPointsBonus` or the unit's own speed. A queued multi-turn move is not re-planned: it is planned from `movePointsMaxArmy`. |
| `movePointsModifier` | `float`<br />read/write | The bonus movement this character gets on top of the base, as a FRACTION - 0.2 means it moves 20% further. Comes from `characterRecord.movementPointsBonus` in steps of 0.05 (and, in Rome, the Pharos and the subterfuge bonus). Writable, but rebuilt from those after every action; write the attribute for a lasting change. ⚠ before this version the read always answered 0. |
| `namedCharacter` | `characterRecord`<br />read/write | The same value as `characterRecord` - both names address the same member. Kept for compatibility with scripts written against older versions. |
| `noCrusadeProgressThisTurn` | `int`<br />read/write | Whether this crusader made no progress this turn. Writable on the same terms as `crusadeNoProgressTurns`; next turn's update reads it to decide whether the no-progress counter keeps running. Medieval II only. |
| `numTurnsIdle` | `int`<br />read/write | How many turns this character has been idle. Writable; the end of turn bumps it on an idle turn and zeroes it on an active one, so a written value stands until then. Medieval II only; reads 0 in Rome, which keeps no such counter. |
| `percentCharacterReligionInRegion` | `float`<br />read/write | How far the region's religion has shifted since this character entered it, 0 to 1. Writable: the shift is the region's religion now minus the baseline taken on entry, so the write moves the baseline and the read answers the value back. Refused in an uninhabited region, which has no religious distribution. Medieval II only. |
| `plaguedDuration` | `int`<br />read/write | How long the character has had the plague, in turns. Reads and writes properly now - the engine had no accessor and this used to answer 0 for everyone. The plague ends once the counter reaches the campaign's plague duration, so writing a high value brings the recovery forward. |
| `popConvertedThisTurn` | `float`<br />read/write | How much population this priest converted last turn. Medieval II only. |
| `regionID` | `int`<br />read/write | The region the character's tile is in. Read-only, and genuinely so: the region is a pure function of the tile and a region is thousands of tiles, so the request does not name one to move to. Write `xCoord` / `yCoord` or call `teleport` and the region follows. |
| `sedentaryTurns` | `int`<br />read/write | How many consecutive turns this character has not moved. Fully writable now, 0 to 65535 - the engine only ever counts up from zero, but nothing derives from the number. |
| `settlement` | `settlementStruct`<br />read-only | The settlement standing on this character's tile, or nil. A besieger sees the settlement it is besieging. |
| `timeInRegion` | `int`<br />read/write | How many turns the character has been in its current region. Writable; the end of turn bumps it and crossing a border zeroes it. Medieval II only. |
| `timeWithArmy` | `int`<br />read/write | How many turns an auxiliary character has been travelling with its stack. Writable; the end of turn bumps it while attached and zeroes it when not. Medieval II only. |
| `turnJoinedCrusade` | `int`<br />read/write | The turn on which this character joined its crusade or jihad. Writable with any turn up to the current one - the ten-turn progress window is keyed on (turn - this), so moving it rotates the window and the engine re-seeds it, but a turn in the FUTURE would wrap the unsigned subtraction and switch the disband penalty on for good. Medieval II only. |
| `unusedMovePoints` | `bool`<br />read/write | Set when a character walked into an obstacle that was not visible when the path was made. Reads and writes both ways now. ⚠ inert in a shipping build: the only thing that ever read it is a diagnostic compiled out of both games, so this is a flag you can park a bool in and nothing else looks. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `visitingArmy` | `armyStruct`<br />read/write | The stack this character merely travels WITH, or nil. Writing a stack moves him into it at once, wherever he stands; writing nil steps him off onto a free tile next to it. Agents only - a general travels with his bodyguard unit. Refused for another faction's stack, a garrisoned stack, a stack with 20 agents already, one in battle, or when he or the stack's general is marked to die. |
| `xCoord` | `int`<br />read/write | The character's tile X. Writable, but it is a MOVE, not a field write: the coordinates are this object's membership of a per-tile list, so setting one runs the same relink, traveller drag and fog-of-war refresh `teleport` does, holding the other coordinate. A character inside a settlement or a fort is marched out first through the engine's own exit - a governor hands his post back, a garrison general takes his stack out, an admiral undocks. Refused only when no tile within five of the target will take it. |
| `yCoord` | `int`<br />read/write | The character's tile Y. Same move as `xCoord`. |

## Methods

### acquire

```
character:acquire(targetChar: character) -> bool
```

Issue a merchant's acquire order - the takeover of a rival merchant's resource monopoly.

Medieval II only: Rome has no merchant agent and no ACQUIRE character action. ⚠ Not to be confused with ancillary acquisition, which is a different operation and works on both ports: characterRecord:acquireAncillary.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetChar` | `character` | the rival merchant. |

**Returns** `bool` — whether the order was accepted.

### assassinate

```
character:assassinate(targetChar: character) -> bool
```

Issue an assassination order. Whether it succeeds is rolled when the action runs.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetChar` | `character` |  |

**Returns** `bool` — whether the order was accepted.

### bribe

```
character:bribe(targetChar: character) -> bool
```

Issue a bribe order against another character.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetChar` | `character` |  |

**Returns** `bool` — whether the order was accepted.

### bribeFort

```
character:bribeFort(targetFort: fortStruct) -> bool
```

Issue a bribe order against a fort.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFort` | `fortStruct` |  |

**Returns** `bool` — whether the order was accepted.

### bribeSettlement

```
character:bribeSettlement(targetSettlement: settlementStruct) -> bool
```

Issue a bribe order against a settlement.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetSettlement` | `settlementStruct` |  |

**Returns** `bool` — whether the order was accepted.

### createFort

```
character:createFort() -> fortStruct?
```

Build a fort on this character's tile. The character must command a stack; the faction pays the culture's fort cost.

**Returns** `fortStruct?` — the new fort, or nil.

### createMoveData

```
character:createMoveData(searchType: int, turns: int) -> characterMoveData?
```

A sorted digest of everything worth reaching inside `getMovementExtents`: the settlements, forts, resources, characters and armies in range, each with what it costs to get there, how many turns it takes and whether it is yours - plus the reachable tiles themselves.

This is the one thing on `character` that is a SNAPSHOT rather than a live view. Nothing keeps it in step with the map, so build one, use it and drop it inside the same turn.

⚠ Runs the pathfinder on a cache miss, exactly as `getMovementExtents` does, and then sweeps the whole flood box. Ask for the smallest turn budget that answers your question, and ask once - the digest is cheap to keep and expensive to rebuild.

TWO WAYS TO READ THE RESULT, over one storage. EOP's surface is all here - `d:getSettlement(0)`, the six `xCount` fields and the sort methods, indexed from 0 exactly as EOP indexes them - and so are six plain 1-based Lua arrays, `d.settlements[1]`, which `ipairs` and `table.sort` work on. They are views onto the same rows: sort through a method and read through an array and the two agree. `strength` is also a field on every row that has one, which EOP's is not, so `sortArmiesStrength()` can equally be written as a `table.sort`. Sorting by distance is already done.

A character with no movement points left gets an EMPTY digest for a one-turn request, which is correct rather than a bug: turn 1 means "with the points in hand".

| Parameter | Type | Description |
| --- | --- | --- |
| `searchType` | `int` | which zone-of-control rules to path under - a searchType enum value. |
| `turns` | `int` | how many turns of movement to explore. Everything in the digest is filtered to this. |

**Returns** `characterMoveData?` — nil outside a campaign, and for a searchType or turn count out of range - the same refusals `getMovementExtents` makes, because it is the same call.

### denounce

```
character:denounce(targetChar: character) -> bool
```

Issue an inquisitor's denounce order against a character.

Medieval II only, and this one has no counterpart anywhere: Rome has no religion model, so no heresy, no inquisitors and no DENOUNCE character action.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetChar` | `character` |  |

**Returns** `bool` — whether the order was accepted.

### diplomacyCharacter

```
character:diplomacyCharacter(targetChar: character) -> bool
```

Issue a diplomacy order against another character.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetChar` | `character` |  |

**Returns** `bool` — whether the order was accepted.

### diplomacyFort

```
character:diplomacyFort(targetFort: fortStruct) -> bool
```

Issue a diplomacy order against a fort.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFort` | `fortStruct` |  |

**Returns** `bool` — whether the order was accepted.

### diplomacySettlement

```
character:diplomacySettlement(targetSettlement: settlementStruct) -> bool
```

Issue a diplomacy order against a settlement.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetSettlement` | `settlementStruct` |  |

**Returns** `bool` — whether the order was accepted.

### getMovementExtents

```
character:getMovementExtents(searchType: int, turns: int) -> characterMovementExtents?
```

Everywhere this character can walk: a rectangle of tiles with, for each one, what it costs to get there and how many turns it takes.

⚠ This runs the pathfinder. It floods outwards from the character and the work grows roughly with the square of `turns`, so ask for the smallest budget that answers your question. The answer is cached per character per zone-of-control rule until the character moves, so asking twice in a turn is cheap.

| Parameter | Type | Description |
| --- | --- | --- |
| `searchType` | `int` | which zone-of-control rules to path under - a searchType enum value. |
| `turns` | `int` | how many turns of movement to explore. |

**Returns** `characterMovementExtents?` — nil outside a campaign, and for a searchType or turn count out of range.

### getTypeID

```
character:getTypeID() -> int
```

The characterType enum value; the same thing `characterType` reads.

**Returns** `int`

### getTypeName

```
character:getTypeName() -> string
```

The character's type as it is spelled in descr_character.

**Returns** `string` — e.g. "named character"; empty if the type is out of range.

### hasFreeTilesToMove

```
character:hasFreeTilesToMove() -> bool
```

Whether this character could step off its tile at all - it has movement points, it is not locked in a zone of control, and at least one neighbour is passable and affordable.

**Returns** `bool`

### isGeneral

```
character:isGeneral() -> bool
```

Whether this is a named character or a (lesser) general - the two types that can command a land army.

**Returns** `bool`

### joinCrusade

```
character:joinCrusade() -> bool
```

Join the crusade that is currently running. Ends hostilities with the other crusading factions and applies the crusade movement bonus, exactly as the UI button does. Medieval II only.

**Returns** `bool` — false when no crusade has been called.

### joinJihad

```
character:joinJihad() -> bool
```

Join the jihad that is currently running. Medieval II only.

**Returns** `bool` — false when no jihad has been called.

### kill

```
character:kill() -> bool
```

Kill this character. The obituary is written and the death is queued; the engine plays the death animation, fires the death event and frees the object on the next faction sweep - exactly what the campaign script's `kill_character` does. The character is NOT gone the instant this returns; test `markedForDeath`.

**Returns** `bool` — always true.

### leaveCrusade

```
character:leaveCrusade(triggerEvent: bool) -> bool
```

Abandon the crusade. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `triggerEvent` | `bool` | fire the general-abandons-crusade event trigger. |

**Returns** `bool` — false when the character is not crusading.

### leaveJihad

```
character:leaveJihad(triggerEvent: bool) -> bool
```

Abandon the jihad. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `triggerEvent` | `bool` | fire the abandon event trigger. |

**Returns** `bool` — false when the character is not on one.

### marry

```
character:marry(targetChar: character) -> bool
```

Issue a princess's marriage proposal against a family member.

Medieval II only: Rome has no princess agent and no MARRY character action. Marriage ITSELF is available on both ports at the record level - see characterRecord:marryWife and characterRecord:createMessageMarriageProposal.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetChar` | `character` | must be a family member. |

**Returns** `bool` — whether the order was accepted.

### moveToTile

```
character:moveToTile(xCoord: int, yCoord: int) -> bool
```

Issue a normal move order. ISSUE-AND-RETURN: the character starts walking over the following frames and this call does not wait for it. The character must have movement points and a path. A tile holding a stack or fleet of his own faction is a join: he merges into it on arrival. Refused when it would not fit (units, room aboard, or 20 agents), when an agent standing next to the stack cannot step onto its tile (a river with no crossing between them), or when he or the general he would join is marked to die.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |

**Returns** `bool` — whether the order was accepted, NOT whether the character arrived.

### reposition

```
character:reposition(xCoord: int, yCoord: int) -> bool
```

Put the character on a tile immediately - no order, no path, no movement points. Travelling characters and a transported army's general come along and the fog of war is redone at both ends. When the tile you name will not take this character the nearest one that will is used instead, searched outward up to five tiles. A character inside a settlement or a fort is marched out first through the engine's own exit: a governor hands his post back, a garrison general takes his stack out, an admiral undocks.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |

**Returns** `bool` — false when the tile is off the map or nothing within five tiles will take it. Every failure is logged.

### sabotage

```
character:sabotage(target: building) -> bool
```

Issue a sabotage order against one specific building.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `building` |  |

**Returns** `bool` — whether the order was accepted.

### sabotageSettlement

```
character:sabotageSettlement(targetSettlement: settlementStruct) -> bool
```

Issue a sabotage order against a settlement - the engine picks the building.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetSettlement` | `settlementStruct` |  |

**Returns** `bool` — whether the order was accepted.

### sendOffMap

```
character:sendOffMap() -> bool
```

Send this character off the map, keeping its record so it can come back. Medieval II only. ⚠ give the character a label first (`giveValidLabel` on its record) or you will not be able to find it again.

**Returns** `bool` — false when the character is already off-map, already dying, or the port has no off-map list.

### setBodyguardUnit

```
character:setBodyguardUnit(unit: unit) -> bool
```

Give a bodyguard to a character that does not have one - typically right after creating it.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `unit` |  |

**Returns** `bool` — false when the character already has a bodyguard.

### setCharacterModel

```
character:setCharacterModel(model: string) -> bool
```

Override this character's strategy-map model, saved with the campaign. Both games: Medieval II gained the per-character override Rome has had since ALX. Pass an empty string to go back to the default model for the character's type and faction. A name descr_model_strat.txt does not define falls back to that default rather than making the character invisible.

| Parameter | Type | Description |
| --- | --- | --- |
| `model` | `string` | a descr_model_strat.txt strat model name. |

**Returns** `bool` — always true.

### setTypeID

```
character:setTypeID(typeId: int) -> bool
```

Change the character's type.

| Parameter | Type | Description |
| --- | --- | --- |
| `typeId` | `int` | a characterType enum value. |

**Returns** `bool` — false when the type is out of range or the port cannot make that change.

### spyCharacter

```
character:spyCharacter(targetChar: character) -> bool
```

Issue a spy order against another character.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetChar` | `character` |  |

**Returns** `bool` — whether the order was accepted.

### spyFort

```
character:spyFort(targetFort: fortStruct) -> bool
```

Issue a spy order against a fort.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFort` | `fortStruct` |  |

**Returns** `bool` — whether the order was accepted.

### spySettlement

```
character:spySettlement(targetSettlement: settlementStruct) -> bool
```

Issue a spy order against a settlement.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetSettlement` | `settlementStruct` |  |

**Returns** `bool` — whether the order was accepted.

### swapBodyguard

```
character:swapBodyguard(unitType: string, experience: int, weapon: int, armour: int) -> bool
```

Replace this character's bodyguard with a fresh unit of the given type and levels. The old bodyguard is disbanded; a character with none simply gets one.

| Parameter | Type | Description |
| --- | --- | --- |
| `unitType` | `string` | the bodyguard (general) unit type to switch to |
| `experience` | `int` | starting experience / chevrons |
| `weapon` | `int` | weapon upgrade level (clamped to the type's cap) |
| `armour` | `int` | armour upgrade level (clamped to the type's cap) |

**Returns** `bool` — false when the type is unknown or is not a general unit type.

### switchFaction

```
character:switchFaction(newFac: factionStruct, keepArmy: bool, keepUnit: bool) -> bool
```

Move this character to another faction. Medieval II kills priests crossing a religion and princesses outright rather than transferring them, which is the engine's own rule.

| Parameter | Type | Description |
| --- | --- | --- |
| `newFac` | `factionStruct` |  |
| `keepArmy` | `bool` | keep the commanded stack. Ignored in Rome, whose engine call takes no flags. |
| `keepUnit` | `bool` | accepted and ignored - the bodyguard always follows the general. |

**Returns** `bool` — false for a null or unchanged faction.

### teleport

```
character:teleport(xCoord: int, yCoord: int) -> bool
```

The same operation as `reposition`, reporting whether it happened. It settles for the closest valid tile when the one you named will not take the character.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |

**Returns** `bool` — whether the character was moved.
