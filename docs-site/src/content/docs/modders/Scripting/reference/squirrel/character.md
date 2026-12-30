---
title: "Character"
description: "A character standing on the campaign map."
slug: modders/scripting/reference/squirrel/character
titleCaseHeadings: false
---

A character standing on the campaign map. Dead characters, wives, children and off-map characters have only a CharacterRecord, which this reaches through `record`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `actionState` | `int`<br />read/write | The action the character is currently set to perform. |
| `army` | `Army`<br />read/write | The stack this character COMMANDS. Writing attaches it as that stack's general; writing null detaches. |
| `blockedPort` | `Port?`<br />read/write | The port this admiral is blockading. The blockade lives on his fleet, so this is the same field `Army.blockedPort` is; writing starts or lifts it. |
| `bodyguard` | `Unit`<br />read-only | The bodyguard unit. |
| `crusade` | `Crusade`<br />read-only | The crusade this character has joined, or null. Medieval II only. A character on a JIHAD reads null here and non-null on `jihad`: the engine hangs both off one pointer, so the two properties test the type. |
| `crusadeJoinTurn` | `int`<br />read/write | The turn the character joined. Writable with any turn up to the current one: the ten-turn progress window is keyed on (turn - this) and the engine re-seeds it, but a turn in the future would wrap the unsigned subtraction and switch the disband penalty on permanently. Medieval II only. |
| `crusadeNoProgressThisTurn` | `bool`<br />read/write | Whether no progress was made this turn. Writable on the same terms; next turn's update reads it to decide whether the counter keeps running. Medieval II only. |
| `crusadeNoProgressTurns` | `int`<br />read/write | Turns without progress towards the target - the number the disband penalty is keyed on. Writing runs the once-per-turn crusade update out of the way first, so the value stands for the rest of the turn. Medieval II only. |
| `crusadeTargetDistance` | `float`<br />read-only | Tiles to the crusade target, computed now from the two positions. Read-only: nothing stores it, so move the character or the crusade's target. The penalty the ten-turn history drives is reachable through `crusadeNoProgressTurns`. Medieval II only. |
| `crusadeType` | `int`<br />read-only | 0 none, 1 crusade, -1 jihad. Medieval II only. |
| `crusadeUpdatedTurn` | `int`<br />read/write | The turn the crusade progress accounting last ran on - the once-per-turn guard inside the crusade update. Moving it back makes the accounting run again this turn, moving it forward skips it. Medieval II only. |
| `dockedPort` | `Port?`<br />read/write | The port this admiral is docked in, or null. Writing it is the whole arrival: the fleet is put on that port's dock tile, whatever was moored there is turned out, and this one moors. Writing null casts off without moving. Refused unless the character commands a fleet of its own, is not shut in a settlement, and the port belongs to its faction - a foreign port is blockaded, see `blockedPort`. |
| `exactX` | `float`<br />read-only | Where the map is drawing him along X, in tiles and fractions of one - the walk position between tiles, not the tile itself. Use it to pin something to the model; use `x` for anything that reasons about the map. |
| `exactY` | `float`<br />read-only | Where the map is drawing him along Y. Same interpolated position as `exactX`. |
| `faction` | `Faction`<br />read-only | The faction this character belongs to. |
| `fort` | `Fort`<br />read-only | The fort on this character's tile, or null. |
| `fowVisible` | `bool`<br />read-only | Whether the map is drawing this character right now - the same test the renderer uses, so a garrisoned, travelling or hidden character answers false. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasPlague` | `bool`<br />read/write | Whether the character carries the plague. Writing true infects it properly (flag and duration); writing false cures it the way the engine does when the illness runs its course. A character shut in a plagued settlement catches it again. |
| `heroAbility` | `string`<br />read/write | The descr_hero_abilities entry, or "". Medieval II only. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `inEnemyTerritory` | `bool`<br />read-only | Whether the character stands in a region owned by someone it is at war with. Asked of the map live, and read-only for that reason - there is no field behind it. (The character's own flag of that name is written once at creation and never updated, in both games.) Move the character, or change the stance. |
| `inEnemyZoc` | `bool`<br />read/write | Whether the character entered an enemy zone of control this turn and therefore cannot leave it again. |
| `infiniteMovementPoints` | `bool`<br />read/write | Stop this character spending movement points. Reads properly now - the engine shipped no getter and this used to answer false for everyone. |
| `isCardSelected` | `bool`<br />read-only | Whether this character's card is in the selection. Not isSelected, which asks whether it is the hud's one active character. |
| `isHovered` | `bool`<br />read-only | Whether the cursor is currently over this character (placeholder). |
| `isSelected` | `bool`<br />read-only | Whether this character is the player's currently-selected one (placeholder). |
| `jihad` | `Jihad`<br />read-only | The jihad this character has joined, or null. Medieval II only. |
| `markedForDeath` | `bool`<br />read/write | Whether this character is queued to die on the next faction sweep - the way to tell someone died before the engine caught up. Writing true is what `kill` does. |
| `movementPoints` | `float`<br />read/write | The movement points actually available for a step - the minimum over the character and everything travelling with it. Writing sets the character's pool and mirrors it onto the bodyguard. A queued multi-turn move is re-planned from the new value, so its move line and the leg walked at end turn follow the write; the order is dropped if the destination can no longer be reached. |
| `movementPointsModifier` | `float`<br />read/write | The bonus movement as a FRACTION - 0.2 means this character moves 20% further. Comes from `record.movementPointsBonus` in steps of 0.05, plus Rome's Pharos and subterfuge bonuses. Writable, but rebuilt from those after every action. Before this version the read always answered 0. |
| `movementPointsPerTurn` | `float`<br />read/write | How much this character gets at the start of a turn. Writable, but rebuilt from the bodyguard, the slowest unit of the stack or descr_character after every action - write `record.movementPointsBonus` for a lasting change. A queued multi-turn move is not re-planned: it is planned from `movementPointsPerTurnWithArmy`. |
| `movementPointsPerTurnWithArmy` | `float`<br />read/write | The per-turn maximum including the stack. Same terms as `movementPointsPerTurn`. The legs of a queued multi-turn move after this turn's are cut from it, so writing re-plans the move. |
| `movementPointsWithArmy` | `float`<br />read/write | The pool including the stack. Writing uses the engine's own override, the one the floating general uses; the value is recomputed as the minimum over the stack after every action, so it holds until the stack next moves. A queued multi-turn move is re-planned from the new value, so its move line and the leg walked at end turn follow the write; the order is dropped if the destination can no longer be reached. |
| `ownMovementPoints` | `float`<br />read/write | The character's own remaining pool. Writing re-plans a queued multi-turn move as `movementPoints` does. |
| `plagueTurns` | `int`<br />read/write | How long the character has had the plague, in turns; the illness ends once it reaches the campaign's plague duration. Reads properly now - the engine shipped no accessor and this used to be unreachable. |
| `populationConverted` | `int`<br />read/write | How much population this priest converted last turn. Medieval II only. |
| `record` | `CharacterRecord`<br />read-only | The persistent record behind this character. |
| `regionId` | `int`<br />read-only | The region the character's tile is in. Read-only: the region is a pure function of the tile, and a region is thousands of tiles, so there is nothing to move to. Set `x` / `y` or call `relocate` and the region follows. |
| `religionShift` | `float`<br />read/write | How far the region's religion has shifted since this character entered it, 0 to 1. Writing moves the baseline the shift is measured from, so the read answers the value back; refused in an uninhabited region. Medieval II only. |
| `sedentaryTurns` | `int`<br />read/write | Consecutive turns without moving, 0 to 65535. Writable; the engine bumps it on an idle turn and moving zeroes it. |
| `settlement` | `Settlement`<br />read-only | The settlement on this character's tile, or null. A besieger sees the settlement it is besieging. |
| `title` | `string`<br />read-only | The character's title as the game prints it - LOCALISED, and varying with his level: "King" or "Prince" for a faction leader, heir or former leader, otherwise the rank title for his type. This is what the native unit card puts after a general's name in its tooltip. `typeName` is the raw descr_character spelling and never changes; this is the one to show a player. |
| `turnsIdle` | `int`<br />read/write | Turns idle. Writable; the end of turn bumps or zeroes it. Medieval II only; 0 in Rome. |
| `turnsInRegion` | `int`<br />read/write | Turns spent in the current region. Writable; crossing a border zeroes it. Medieval II only. |
| `turnsWithArmy` | `int`<br />read/write | Turns an auxiliary character has travelled with its stack. Writable. Medieval II only. |
| `typeId` | `int`<br />read/write | The character type. Writing it re-points the character at a different descr_character row, which also swaps the strategy models, the portraits and the permitted actions. Compare against the enum table - the numbers differ between the two games. |
| `typeName` | `string`<br />read-only | The character type as spelled in descr_character. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `visitingArmy` | `Army`<br />read/write | The stack this character travels WITH. Writing a stack moves him into it at once, wherever he stands - no movement points, no adjacency - the way `Army.transportedArmy` boards a fleet; a stack aboard a fleet puts him on the fleet. Writing null steps him off onto a free tile next to the stack. Agents only: a general travels with his bodyguard unit, so move him with moveTo or transfer the unit. Also refused for a stack of another faction, a garrisoned stack (move him into the settlement or fort instead), a stack that already has 20 agents, a stack in battle, and a character - him or the stack's general - who is marked to die. |
| `x` | `int`<br />read/write | Tile X. Writing one axis is a MOVE holding the other - the same relink, traveller drag and fog-of-war refresh `relocate` does. Use `relocate` to change both at once; it is one move rather than two. |
| `y` | `int`<br />read/write | Tile Y. Same move as `x`. |

## Methods

### canMove

```
Character.canMove() -> bool
```

Whether this character could step off its tile at all: it has movement points, it is not locked in a zone of control, and a neighbour is passable and affordable.

**Returns** `bool`

### createArmy

```
Character.createArmy() -> Army?
```

Give this character an army to command. A general who already commands one gets that stack back - creating a second would strand the first. A general garrisoned in a settlement or fort, or riding in another general's army, gets that stack: his bodyguard lives there.

**Returns** `Army?` — The army, or null when the character has no faction.

### createFort

```
Character.createFort() -> Fort?
```

Build a fort on this character's tile. The character must command a stack; the faction pays the culture's fort cost.

**Returns** `Fort?` — the new fort, or null.

### infoVisibleTo

```
Character.infoVisibleTo(faction: Faction, category: int) -> bool
```

Whether `faction` may see a category of this character's info under the spying rules (owner sees all). `category` is an Enum.SpyInfo value - for a character the ones that matter are numbers, experience, upgrades, stats and traits.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` | the viewing faction. |
| `category` | `int` | An Enum.SpyInfo value. |

**Returns** `bool` — whether that category is visible to `faction`.

### isCrusading

```
Character.isCrusading() -> bool
```

Whether the character is on a crusade or a jihad. Medieval II only.

**Returns** `bool`

### isGeneral

```
Character.isGeneral() -> bool
```

Whether this is a named character or a general - the two types that can command a land army.

**Returns** `bool`

### isValid

```
Character.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### joinCrusade

```
Character.joinCrusade() -> bool
```

Join the running crusade: ends hostilities with the other crusading factions and applies the movement bonus, as the UI button does. Medieval II only.

**Returns** `bool` — false when no crusade has been called.

### joinJihad

```
Character.joinJihad() -> bool
```

Join the running jihad. Medieval II only.

**Returns** `bool`

### kill

```
Character.kill() -> bool
```

Kill this character. The obituary is written and the death queued; the engine plays the animation, fires the death event and frees the object on the next faction sweep - the same thing the campaign script's kill_character does. The character is NOT gone the instant this returns; test `markedForDeath`.

**Returns** `bool` — always true.

### leaveCrusade

```
Character.leaveCrusade(triggerEvent: bool) -> bool
```

Abandon the crusade. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `triggerEvent` | `bool` | fire the event trigger. |

**Returns** `bool`

### leaveJihad

```
Character.leaveJihad(triggerEvent: bool) -> bool
```

Abandon the jihad. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `triggerEvent` | `bool` |  |

**Returns** `bool`

### movementDigest

```
Character.movementDigest(searchType: int, turns: int) -> MoveDigest?
```

Everything worth reaching inside `movementExtents`: the settlements, forts, resources, characters and armies in range, each with what it costs to get there, how many turns it takes and whether it is yours - plus the reachable tiles themselves.

A SNAPSHOT the script owns, not a live view. ⚠ runs the pathfinder on a cache miss and then sweeps the whole flood box, so ask for the smallest turn budget that answers the question and ask once.

A character with no movement points left gets an EMPTY digest for a one-turn request: turn 1 means 'with the points in hand'.

| Parameter | Type | Description |
| --- | --- | --- |
| `searchType` | `int` | which zone-of-control rules to path under. |
| `turns` | `int` | how many turns of movement to explore. Everything in the digest is filtered to this. |

**Returns** `MoveDigest?` — null outside a campaign, and for a searchType or turn count out of range - the same refusals `movementExtents` makes, because it is the same call.

### movementExtents

```
Character.movementExtents(searchType: int, turns: int) -> MovementExtents?
```

Everywhere this character can walk. ⚠ Runs the pathfinder: the work grows roughly with the square of `turns`, so ask for the smallest budget that answers your question. The answer is cached per character until it moves.

| Parameter | Type | Description |
| --- | --- | --- |
| `searchType` | `int` | which zone-of-control rules to path under. |
| `turns` | `int` | how many turns of movement to explore. |

**Returns** `MovementExtents?` — null outside a campaign, and for a searchType or turn count out of range.

### moveTo

```
Character.moveTo(x: int, y: int) -> bool
```

Issue a normal move order. ISSUE-AND-RETURN: the character walks over the following frames and this does not wait for it. A tile holding a stack or fleet of his own faction is a join, as when the player drops him on it: he walks up and joins it on arrival - a general brings his stack and merges it, or boards it onto the fleet. Refused when it would not fit: too many units, not enough room aboard, or 20 agents already - when an agent standing next to the stack cannot step onto its tile (a river with no crossing between them), and when he or the general he would join is marked to die. An own settlement or fort makes him a visitor there.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — whether the order was accepted, NOT whether it arrived.

### orderAcquire

```
Character.orderAcquire(target: Character) -> bool
```

Issue a merchant's acquire order against a rival merchant's resource monopoly. Medieval II only. ⚠ Unrelated to ancillary acquisition, which works on both ports.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Character` | the rival merchant. |

**Returns** `bool`

### orderAssassinate

```
Character.orderAssassinate(target: Character) -> bool
```

Issue an assassination order.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Character` |  |

**Returns** `bool` — whether the order was accepted.

### orderBribe

```
Character.orderBribe(target: Character) -> bool
```

Issue a bribe order against a character.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Character` |  |

**Returns** `bool`

### orderBribeFort

```
Character.orderBribeFort(target: Fort) -> bool
```

Issue a bribe order against a fort.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Fort` |  |

**Returns** `bool`

### orderBribeSettlement

```
Character.orderBribeSettlement(target: Settlement) -> bool
```

Issue a bribe order against a settlement.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Settlement` |  |

**Returns** `bool`

### orderDenounce

```
Character.orderDenounce(target: Character) -> bool
```

Issue an inquisitor's denounce order. Medieval II only - Rome has no religion model and therefore no heresy, inquisitors or DENOUNCE action.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Character` |  |

**Returns** `bool`

### orderDiplomacy

```
Character.orderDiplomacy(target: Character) -> bool
```

Issue a diplomacy order against a character.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Character` |  |

**Returns** `bool` — whether the order was accepted.

### orderDiplomacyOnFort

```
Character.orderDiplomacyOnFort(target: Fort) -> bool
```

Issue a diplomacy order against a fort.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Fort` |  |

**Returns** `bool`

### orderDiplomacyOnSettlement

```
Character.orderDiplomacyOnSettlement(target: Settlement) -> bool
```

Issue a diplomacy order against a settlement.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Settlement` |  |

**Returns** `bool`

### orderMarry

```
Character.orderMarry(target: Character) -> bool
```

Issue a princess's marriage proposal. Medieval II only - Rome has no princess agent and no MARRY action. For marriage itself, which both ports have, use the character record's marriage calls.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Character` | must be a family member. |

**Returns** `bool`

### orderSabotageBuilding

```
Character.orderSabotageBuilding(target: Building) -> bool
```

Issue a sabotage order against one building.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Building` |  |

**Returns** `bool`

### orderSabotageSettlement

```
Character.orderSabotageSettlement(target: Settlement) -> bool
```

Issue a sabotage order against a settlement - the engine picks the building.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Settlement` |  |

**Returns** `bool`

### orderSpy

```
Character.orderSpy(target: Character) -> bool
```

Issue a spy order against a character.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Character` |  |

**Returns** `bool`

### orderSpyOnFort

```
Character.orderSpyOnFort(target: Fort) -> bool
```

Issue a spy order against a fort.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Fort` |  |

**Returns** `bool`

### orderSpyOnSettlement

```
Character.orderSpyOnSettlement(target: Settlement) -> bool
```

Issue a spy order against a settlement.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Settlement` |  |

**Returns** `bool`

### refreshInfoVisibleTo

```
Character.refreshInfoVisibleTo(faction: Faction) -> bool
```

Works out what `faction` knows of this character (and the army it leads) this turn from its spies, generals, settlements and watchtowers in sight, as opening the game's character scroll does. Call it once when the character is shown, not every frame.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` | the viewing faction. |

**Returns** `bool` — true when something of `faction`'s has the character in sight; false for its owner.

### relocate

```
Character.relocate(x: int, y: int) -> bool
```

Put the character on a tile immediately - no order, no path, no movement points. Travelling characters and a transported army's general come along. When the tile will not take this character the nearest one that will is used, searched outward up to five tiles. A character inside a settlement or a fort is marched out first through the engine's own exit - a governor hands his post back, a garrison general takes his stack out, an admiral undocks.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — false when the tile is off the map or nothing within five tiles will take it. Every failure is logged.

### select

```
Character.select() -> bool
```

Select this character on the strat map, as clicking it would - without the click path's hooks or voice-over. Only the player's own can be selected; anyone else's is refused.

**Returns** `bool` — True if it was selected.

### selectCard

```
Character.selectCard(mode: int) -> bool
```

Select this character's CARD on the hud rack - what clicking an agent card does, and what an order reads, since the engine's selection IS its cards. Distinct from select(), which sets the one active character the strat hud tracks. The card is made if the engine has none: cards are only built for whatever tab the native hud last asked for, so one a script racked itself has none.

| Parameter | Type | Description |
| --- | --- | --- |
| `mode` | `int` | An Enum.SelectMode value: replace, add or toggle. |

**Returns** `bool` — False if no card could be made, or its card refused.

### sendOffMap

```
Character.sendOffMap() -> bool
```

Send this character off the map, keeping its record so it can come back. Medieval II only. Give the character a label first or you will not find it again.

**Returns** `bool`

### setBodyguard

```
Character.setBodyguard(unit: Unit) -> bool
```

Give a bodyguard to a character that does not have one - typically right after creating it. Replacing a live bodyguard is the engine's own swap, which creates the replacement itself.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `Unit` |  |

**Returns** `bool` — false when the character already has one.

### setStratModel

```
Character.setStratModel(model: string) -> bool
```

Override this character's strategy-map model, saved with the campaign. Both games. Pass an empty string to go back to the default for the character's type and faction; a name descr_model_strat.txt does not define falls back to that default rather than making the character invisible.

| Parameter | Type | Description |
| --- | --- | --- |
| `model` | `string` | a descr_model_strat.txt strat model name. |

**Returns** `bool` — always true.

### swapBodyguard

```
Character.swapBodyguard(unitType: string, experience: int, weapon: int, armour: int) -> bool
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
Character.switchFaction(faction: Faction, keepArmy: bool, keepBodyguard: bool) -> bool
```

Move this character to another faction. Medieval II kills priests crossing a religion and princesses outright rather than transferring them - the engine's own rule.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` |  |
| `keepArmy` | `bool` | keep the commanded stack. Ignored in Rome. |
| `keepBodyguard` | `bool` | accepted and ignored - the bodyguard always follows. |

**Returns** `bool` — false for a null or unchanged faction.
