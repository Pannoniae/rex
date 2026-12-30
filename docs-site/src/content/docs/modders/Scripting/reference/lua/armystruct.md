---
title: "armyStruct"
description: "An army or navy - the stack a character leads, an unled garrison force, or a fleet."
slug: modders/scripting/reference/lua/armystruct
titleCaseHeadings: false
---

An army or navy - the stack a character leads, an unled garrison force, or a fleet. Held as a generation-counted handle, so a reference to a stack that has since been destroyed reads as dead rather than as freed memory. `siegeStruct`'s members are registered here too: `army.siege` is this same army when it is besieging something and nil otherwise, so `army.siege.siegeTurns` works.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `alliance` | `int`<br />read/write | Which side of the battle this stack is on. Bounds-checked on write - the engine indexes the alliance array with it unchecked. Battle only. |
| `bannerBlue` | `int`<br />read/write | See `bannerRed`. |
| `bannerGreen` | `int`<br />read/write | See `bannerRed`. |
| `bannerRed` | `int`<br />read/write | Red channel of this stack's banner colour override, 0-255. Takes effect only once `bannerSet` is true; until then the standard uses the faction colour. Saved with the campaign. |
| `bannerSet` | `bool`<br />read/write | Whether this stack draws its own banner colour instead of the faction's. Setting it false puts the standard back on the faction colour and leaves the three channels where they were. |
| `battleLadders` | `int`<br />read/write | Ladders still standing in the current battle. Reset from `ladders` when the battle opens, so a campaign-time write does not survive. Battle only. |
| `battleOutcome` | `int`<br />read/write | How far post-battle resolution has got for this stack: 0 none, 1 engagement, 2 phase 1, 3 phase 2. Out-of-range writes are refused. Set to 1 when the stack joins a battle, advanced by the campaign map's post-battle resolution, and back to 0 once that finishes, so it is meaningful on the campaign map as well as in battle. |
| `battleRams` | `int`<br />read/write | Rams still standing. See `battleLadders`. Battle only. |
| `battleTowers` | `int`<br />read/write | Siege towers still standing. See `battleLadders`. Battle only. |
| `besiegedFort` | `fortStruct?`<br />read-only | The fort under siege, nil when the target is a settlement or there is no siege. |
| `besiegedSettlement` | `settlementStruct?`<br />read-only | The settlement under siege, nil when the target is a fort or there is no siege. |
| `besieger` | `armyStruct?`<br />read-only | `siegeStruct.besieger` - the army conducting the siege, i.e. this one. |
| `blockedPort` | `portStruct?`<br />read/write | The port this fleet is blockading, or nil. Writing a port starts the blockade and writing nil lifts it. Refused when the fleet has no general or the port is already blockaded by somebody else. |
| `boardedArmy` | `armyStruct?`<br />read/write | The passengers this fleet is carrying. Writing attaches an army; writing nil detaches the current one. |
| `canRetreat` | `bool`<br />read/write | Whether the stack may retreat from a campaign-map battle. Campaign only. |
| `commandingArmy` | `armyStruct?`<br />read/write | The army this one is reinforcing. Battle only. |
| `commandingArmyThatGivesCommands` | `armyStruct?`<br />read/write | The army whose orders this AI stack is following. Medieval II only; reads nil and refuses writes in Rome, which has no support-army link. Battle only. |
| `deadUnitsNum` | `int`<br />read/write | How many of this stack's units have died or fled in the current battle and are waiting for the post-battle restore. Zero on the campaign map. The write is refused: it is the length of that parking list, and shortening it would strand the units nothing else points at. Battle only. |
| `equipmentQueueCount` | `int`<br />read/write | How many items are in the siege-equipment build queue, 0-25. Writing a SMALLER number trims the queue from the end through the engine's own remover. Writing a larger one is refused: a new entry needs the kind of engine to build, which a count does not carry. |
| `faction` | `factionStruct?`<br />read/write | The faction that owns this army. Writing moves the army into the new owner's army list (EOP left it in the old one). |
| `finished` | `bool`<br />read/write | Whether the siege has ended. Writable, and setting it is how a script calls a siege off: the engine polls it once per turn and runs its own clean teardown. Clearing it before that poll cancels the request. Refused when the besieged settlement or fort is already gone, because the teardown needs it to report the outcome. |
| `finishedBattle` | `bool`<br />read/write | Whether the battle this stack fought has just finished. Set when the battle ends (fought, auto-resolved or withdrawn from) and cleared once the campaign map has resolved its retreat, reform or destruction, so it is only ever true at the very end of a battle and on the campaign map after it. |
| `generalBattleCommand` | `int`<br />read/write | The general's morale bonus to his troops. Written once when the battlefield general is built, so a write holds for the rest of the battle. It is added straight to the morale of every unit inside the command radius, and the engine puts no bounds on it. Battle only. |
| `generalCommandRadius` | `float`<br />read/write | ⚠ The name is a misnomer: this is the general's command radius SQUARED, which is how the engine stores it. Kept for compatibility with scripts written against older versions, which are calibrated against it. Take the square root if you want metres, or use the house Squirrel API, which serves both. Writable, and what you write is also squared - the engine sets it once when the battlefield general is built, so it holds for the rest of the battle. Battle only. |
| `generalDeathTimer` | `int`<br />read/write | Ticks left on the recently-died-general morale window, -1 when the general is alive. Counted down one per tick and stopped at 0, so a write is the length of the window from now on. The read that uses it also requires the general to be gone, so setting it on a live general changes nothing visible. Battle only. |
| `generalRoutTimer` | `int`<br />read/write | Ticks left on the recently-fled-general window. See `generalDeathTimer`. Battle only. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hiddenUnitCount` | `int`<br />read/write | ⚠ Reads 0 unless a script puts something there. The engine field is a cut feature: nothing in either port ever increments it, and it reads 0 in the original game too. Because nothing derives from it, the write now works and holds until the next battle opens, which makes it per-stack scratch rather than a hidden-unit count. For the real thing use the per-unit `isHidden`. Battle only. |
| `inBattle` | `bool`<br />read/write | Whether the stack is in a battle right now. The write is refused. The engine's mutators are open_for_battle / close_for_battle, and they are a matched pair the battle runs exactly once each: opening allocates the stack's soldier pools and links every man into the battlefield, closing frees them. Running either from a script either strands the stack in battle state on the campaign map or frees soldiers the running battle is still simulating. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isAdmiral` | `bool`<br />read/write | Whether this stack is a fleet. Armies and navies are the same type here; this is the flag that tells them apart. |
| `isBlockadingPort` | `bool`<br />read-only | Whether this fleet is blockading a port. |
| `isHalfDestroyed` | `bool`<br />read/write | Whether the stack has lost half its men in this battle. Medieval II only; reads false and refuses the write in Rome, which has no such latch. A latch like `moraleBroken`: setting it suppresses the half-destroyed event trigger, clearing it re-arms both the check and the trigger. Battle only. |
| `isReinforcement` | `bool`<br />read/write | Whether this stack entered the battle as a reinforcement. Battle only. |
| `isReinforcing` | `bool`<br />read/write | Whether the stack is drip-feeding its units into `commandingArmy` one per tick. Writable: the engine sets it once, when a drip-fed reinforcement joins, and never touches it again, so a script's value sticks for the rest of the battle. Turning it ON is refused unless the stack has an army to reinforce and that army belongs to the same faction, because the engine only checks that with an assert. Battle only. |
| `ladders` | `int`<br />read/write | Ladders this stack has built on the campaign map. Writing sets both the built count and the in-battle remaining count. |
| `leader` | `character?`<br />read/write | The army's general. Nil for a garrison stack sitting inside a settlement or fort. |
| `maxGroups` | `int`<br />read/write | How many unit-group slots the stack has: 20 during a battle, 0 on the campaign map. The write is refused, and this one is not squeamishness - the slots are a pre-allocated pool, every grouped unit holds a pointer INTO it, and resizing the pool dangles all of them. Groups are addressed by slot: use `defineUnitGroup` and `getGroup`. Battle only. |
| `moraleBroken` | `bool`<br />read/write | Whether the stack has so few men left that every unit takes a morale penalty. A latch: while it is set the engine's own check returns immediately, so a script's true is never overwritten, and a script's false re-arms the check for the next tick. Battle only. |
| `numOfCharacters` | `int`<br />read/write | How many characters travel with the stack: agents and secondary generals, NOT the leading general. Lowering it detaches them from the tail through the engine's own `travelling_character_detach`; they are left standing on the map as free agents, not killed. Raising it is refused - a count carries no character to put in the list. |
| `numOfUnits` | `int`<br />read/write | How many units are in the stack. Lowering it destroys units from the tail through the engine's own `unit_destroy` - the same call `unit:kill` makes, so a general's bodyguard grants him a deathwish on the way out. Raising it is refused: a new UNIT needs a type and a soldier count, which a number does not carry - use `createUnit`. |
| `rams` | `int`<br />read/write | Rams built. See `ladders`. |
| `rebelEntry` | `rebelFaction?`<br />read/write | The descr_rebel_factions entry behind this rebel stack - which band of rebels it is, and therefore which unit types a revolt raises and which banner it flies. Nil for anything that is not the slave faction's. Writing it moves the stack to a different entry and leaves `subFactionID` - which faction the rebels would BECOME - alone; that is a separate decision and has its own row. |
| `reform_point_x` | `float`<br />read/write | The same value as `reformPointX` - both names address the same member. Kept for compatibility with scripts written against older versions. |
| `reform_point_y` | `float`<br />read/write | The same value as `reformPointY`. See `reform_point_x`. |
| `reformPointX` | `float`<br />read/write | Where fleeing units head to reform. Battle only. |
| `reformPointY` | `float`<br />read/write | See `reformPointX`. Battle only. |
| `regionID` | `int`<br />read/write | The region the army is standing in. ⚠ Writing it is a raw field write with no re-homing - the stack is not moved. |
| `routedBattle` | `bool`<br />read/write | ⚠ The name is a misnomer: this is the has-given-up-all-hope latch, not a rout flag. Writing true forces the stack to give up - it routs every unit with no rally and files the resignation with the battle stats. Writing false un-latches it and recomputes the strength the give-up zeroed; the engine re-evaluates from the next tick and will latch it again if the stack is still routing. Battle only. |
| `shipArmy` | `armyStruct?`<br />read/write | The fleet this army is aboard. Writing boards it; writing nil disembarks. |
| `siege` | `armyStruct?`<br />read-only | The siege this army is conducting, or nil. It hands back the army itself: `siegeStruct`'s members are registered on `armyStruct`, so `army.siege.siegeTurns` and `army.siegeTurns` are the same read. |
| `siegeAssaults` | `int`<br />read/write | ⚠ Reads 0 unless a script puts something there. The counter is dead in both ports - declared, saved and loaded, but never incremented and never read. That makes the write safe and the field per-siege scratch that survives a save. Refused when this stack is not besieging. |
| `siegeCasualties` | `int`<br />read/write | Casualties the besieging army has taken. Writable - the engine's only mutator is additive, so a set is expressed as the delta. |
| `siegeTurns` | `int`<br />read/write | How many turns the siege has lasted. Nil when not besieging, and the write is refused when this stack is not. End of turn adds one on top of whatever is stored, so a write moves the whole siege clock. Sap-point durations are counted separately and do not move with it. |
| `soldierCountStart` | `int`<br />read/write | How many men the besieging army had when the siege began - the number the surrender check divides by. Snapshotted once and never rewritten, so a write holds for the whole siege. 0 is accepted because that surrender check is commented out in both ports. |
| `subFactionID` | `int`<br />read/write | The rebel sub-faction this army belongs to, for the slave faction's stacks. |
| `supportingArmiesCampaign` | `int`<br />read/write | How many armies support this one on the campaign map. Cleared when a battle is set up. Campaign only. |
| `tired` | `bool`<br />read/write | Whether every unit in the stack is at least tired. Medieval II only; Rome refuses the write. Not the campaign-map fatigue. A latch: clearing it re-arms the per-tick count and the army-tired event trigger. It does not change any soldier's actual fatigue. Battle only. |
| `totalStrength` | `int`<br />read/write | The stack's combat potential. Reads 0 once the army has given up. Writable, but short-lived by nature: the engine recomputes it on every soldier-count change, so the value holds until the next casualty. In between it is what the AI's strength comparisons and the morale-broken check read. |
| `totalStrengthStart` | `int`<br />read/write | What `totalStrength` was when the battle opened. Snapshotted once and never touched again, so a write holds for the whole battle. It is the denominator the give-up and morale-broken comparisons measure the current strength against. Battle only. |
| `towers` | `int`<br />read/write | Siege towers built. See `ladders`. |
| `upkeepModifier` | `int`<br />read/write | The stack's wage adjustment, meant to be 0-100 percent. Nothing clamps it. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xCoord` | `int`<br />read-only | The tile the army stands on. The army has no position of its own - it borrows the general's, the transporting fleet's or the residence's - so this reads nil when it has none of the three. |
| `yCoord` | `int`<br />read-only | See `xCoord`. |

## Methods

### attackArmy

```
armyStruct:attackArmy(defender: armyStruct) -> int
```

Attack another stack. Refused when the defender is inside a settlement or fort - that is an assault, not an army attack. Issue-and-return. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `defender` | `armyStruct` |  |

**Returns** `int` — 0 failed, 1 the order was issued.

### blockadePort

```
armyStruct:blockadePort(port: portStruct) -> bool
```

Blockade a port. Issue-and-return: this is the generic assault dispatcher aimed at a port, so the fleet paths to it first. Writing `blockedPort` is the immediate state change. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `port` | `portStruct` |  |

**Returns** `bool` — whether the order was issued.

### buildWatchTower

```
armyStruct:buildWatchTower() -> bool
```

Build a watchtower on the stack's tile. The engine's own checks run - a named general, not sieging, a valid tile, enough money. Campaign only.

**Returns** `bool`

### canStartAssault

```
armyStruct:canStartAssault(target: settlementStruct) -> bool
```

Whether this stack could assault a settlement: always true against an empty one, otherwise the engine's assault check while already besieging and a wall-penetration test before that. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `settlementStruct` |  |

**Returns** `bool`

### canStartAssaultFort

```
armyStruct:canStartAssaultFort(target: fortStruct) -> bool
```

Whether this stack could assault a fort. See `canStartAssault`. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `fortStruct` |  |

**Returns** `bool`

### canStartSiege

```
armyStruct:canStartSiege(target: settlementStruct) -> bool
```

Whether this stack could besiege a settlement. False while the stack is under a script's attack ban (Squirrel army.attackPrevented). Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `settlementStruct` |  |

**Returns** `bool`

### canStartSiegeFort

```
armyStruct:canStartSiegeFort(target: fortStruct) -> bool
```

Whether this stack could besiege a fort. False while the stack is under a script's attack ban (Squirrel army.attackPrevented). Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `fortStruct` |  |

**Returns** `bool`

### createEOPUnit

```
armyStruct:createEOPUnit(index: int, exp: int, armor: int, weapon: int) -> unit?
```

Create a unit of a script-added type. Identical to `createUnitByIDX` - runtime-added types go through the same registry. Refused while the stack is in a battle.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `exp` | `int` |  |
| `armor` | `int` |  |
| `weapon` | `int` |  |

**Returns** `unit?`

### createUnit

```
armyStruct:createUnit(type: string, exp: int, armor: int, weapon: int, soldiers: int) -> unit?
```

Create a unit in this stack by its export_descr_unit name. Refused while the stack is in a battle.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` |  |
| `exp` | `int` |  |
| `armor` | `int` |  |
| `weapon` | `int` |  |
| `soldiers` | `int` | optional; negative or absent for the default. |

**Returns** `unit?` — nil when the type is unknown or the stack is full.

### createUnitByIDX

```
armyStruct:createUnitByIDX(index: int, exp: int, armor: int, weapon: int, soldiers: int) -> unit?
```

Create a unit in this stack by EDU index. For a type added at runtime the index a script was handed is not the record index; both are accepted. Refused while the stack is in a battle.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `exp` | `int` |  |
| `armor` | `int` |  |
| `weapon` | `int` |  |
| `soldiers` | `int` | optional; negative or absent for the default. |

**Returns** `unit?`

### defineUnitGroup

```
armyStruct:defineUnitGroup(name: string, unit: unit) -> unitGroup?
```

Put a unit into the stack's first free unit-group slot and hand back the group. The name is registered in the battle script's own label table, so `unit_group_*` script commands and the DSL's `unit_group_from_label` find the group by it afterwards. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | the battle-script label; "" for none. |
| `unit` | `unit` | must be in this stack and in no group. |

**Returns** `unitGroup?` — nil when every slot is in use.

### findInFort

```
armyStruct:findInFort() -> fortStruct?
```

The fort this stack is garrisoning.

**Returns** `fortStruct?` — nil when it is not in one.

### findInSettlement

```
armyStruct:findInSettlement() -> settlementStruct?
```

The settlement this stack is garrisoning.

**Returns** `settlementStruct?` — nil when it is not in one.

### getCharacter

```
armyStruct:getCharacter(index: int) -> character?
```

A travelling character by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. numOfCharacters-1. |

**Returns** `character?` — nil when out of range.

### getDeadUnit

```
armyStruct:getDeadUnit(index: int) -> unit?
```

A dead-or-fled unit by index, 0-based. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. deadUnitsNum-1. |

**Returns** `unit?` — nil when out of range.

### getGroup

```
armyStruct:getGroup(index: int) -> unitGroup?
```

A unit group by slot index, 0-based. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. maxGroups-1. |

**Returns** `unitGroup?` — nil when out of range or outside a battle.

### getNumberOfCategory

```
armyStruct:getNumberOfCategory(category: int) -> int
```

How many units of one category the stack holds.

| Parameter | Type | Description |
| --- | --- | --- |
| `category` | `int` | a `unitCategory` value. |

**Returns** `int` — 0 for an unknown category.

### getQueueItem

```
armyStruct:getQueueItem(index: int) -> table?
```

One item of the siege-equipment build queue, as a read-only table of six keys: `type`, `frozen`, `valid`, `cost`, `remainingCost`, `percentComplete`. It is a copy of the queue slot, so writing into the table changes nothing.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. equipmentQueueCount-1. |

**Returns** `table?` — nil when out of range or not besieging.

### getUnit

```
armyStruct:getUnit(index: int) -> unit?
```

A unit by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. numOfUnits-1. |

**Returns** `unit?` — nil when out of range.

### isAllyTo

```
armyStruct:isAllyTo(other: armyStruct) -> bool
```

Whether another army's faction is allied to this one's. Same faction is always an ally. Strict alliance only - a merely non-hostile stance does not count.

| Parameter | Type | Description |
| --- | --- | --- |
| `other` | `armyStruct` |  |

**Returns** `bool`

### isAllyToFaction

```
armyStruct:isAllyToFaction(other: factionStruct) -> bool
```

Whether this army is allied to a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `other` | `factionStruct` |  |

**Returns** `bool`

### isEnemyTo

```
armyStruct:isEnemyTo(other: armyStruct) -> bool
```

Whether another army's faction is at war with this one's. Same faction is never an enemy.

| Parameter | Type | Description |
| --- | --- | --- |
| `other` | `armyStruct` |  |

**Returns** `bool`

### isEnemyToFaction

```
armyStruct:isEnemyToFaction(other: factionStruct) -> bool
```

Whether this army is at war with a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `other` | `factionStruct` |  |

**Returns** `bool`

### liftBlockade

```
armyStruct:liftBlockade() -> bool
```

End the blockade this fleet is maintaining. Campaign only.

**Returns** `bool` — false when it was not blockading anything.

### liftSiege

```
armyStruct:liftSiege() -> bool
```

End the siege this stack is conducting. Campaign only.

**Returns** `bool` — false when it was not besieging anything.

### mergeArmies

```
armyStruct:mergeArmies(targetArmy: armyStruct, force: bool) -> armyStruct?
```

Merge this stack into another. The target absorbs this one. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetArmy` | `armyStruct` |  |
| `force` | `bool` | optional, default true; false runs the engine's can-receive check first. |

**Returns** `armyStruct?` — the surviving stack, nil when refused.

### moveTactical

```
armyStruct:moveTactical(x: int, y: int, forceMerge: bool) -> armyStruct?
```

Order the whole stack to a tile - the order the game gives when you select all its units and right-click the map. ISSUE-AND-RETURN: it walks over the following frames and spends movement points, and a route longer than one turn carries on in later turns. As in the game, a land stack's agents leave it first and step off onto a neighbouring tile; they do not go along. An own stack, settlement or fort on the tile is merged into on arrival. The units walk as a NEW stack - this reference then stops being valid, use the returned one - when a named character leads them (he goes with them) or when forceMerge is true. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `forceMerge` | `bool` | false lets a captain's stack walk as itself, and when an adjacent merge will not fit the player's faction gets the exchange screen instead of the move. true always walks as a new stack and never opens the screen. |

**Returns** `armyStruct?` — the stack the units are in once the order is issued - the new one when they were moved into one.

### releaseUnits

```
armyStruct:releaseUnits() -> bool
```

Hand every unit back to whoever should be driving it - the player if this stack is one of theirs, the AI otherwise. Battle only.

**Returns** `bool`

### setAiActiveSet

```
armyStruct:setAiActiveSet(activeSet: int) -> bool
```

Set every unit's control status: 0 player-controlled, 1 AI-controlled, 2 script-controlled, 3 formerly-scripted.

| Parameter | Type | Description |
| --- | --- | --- |
| `activeSet` | `int` |  |

**Returns** `bool`

### siegeFort

```
armyStruct:siegeFort(fort: fortStruct, isAttack: bool) -> bool
```

Besiege or assault a fort. See `siegeSettlement`. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `fort` | `fortStruct` |  |
| `isAttack` | `bool` |  |

**Returns** `bool`

### siegeSettlement

```
armyStruct:siegeSettlement(settlement: settlementStruct, isAttack: bool) -> bool
```

Besiege a settlement, or assault it. Issue-and-return: the order is queued on the general and resolves over the following ticks. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `settlement` | `settlementStruct` |  |
| `isAttack` | `bool` | false maintains a siege, true assaults. |

**Returns** `bool` — whether the order was issued.

### sortStack

```
armyStruct:sortStack(sortMode: int, sortMode2: int, sortMode3: int) -> bool
```

Reorder the stack by up to three `sortType` keys, most significant first. The general's bodyguard always stays first.

| Parameter | Type | Description |
| --- | --- | --- |
| `sortMode` | `int` | a `sortType` value, 0 for none. |
| `sortMode2` | `int` |  |
| `sortMode3` | `int` |  |

**Returns** `bool`
