---
title: "unit"
description: "One unit inside an army."
slug: modders/scripting/reference/lua/unit
titleCaseHeadings: false
---

One unit inside an army. Held as a generation-counted handle, so a reference to a unit that has since been destroyed reads as dead rather than as freed memory. `unitPositionData` and `unitStats` are folded onto this type: `unit.unitPositionData` and `unit.unitStats` both hand back the unit, and their members are registered here, so `unit.unitStats.chargeBonus` works.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiActiveSet` | `int`<br />read/write | Who drives this unit: 0 player, 1 AI, 2 script, 3 formerly-scripted - a unit the script has released back to its owner. |
| `aiGroupData` | `unitAiGroupData?`<br />read-only | What the battle AI is currently thinking about this unit: which objective has claimed it, whether the melee manager has taken it over, and where the AI wants it standing. Nil unless the unit is under battle-AI control - a player's units, and every unit outside a battle, have no such block at all. Battle only. |
| `alias` | `string`<br />read/write | The unit's custom (legion) name. Nothing in either port populates it at recruit time, so it reads "" unless a script or a save set it. |
| `angle` | `float`<br />read/write | Facing in DEGREES. Stored as a 16-bit binary angle, so the conversion is exact. Battle only. |
| `armourInBattle` | `int`<br />read/write | Base armour plus armour upgrades, as used in combat. Battle only. |
| `armourLVL` | `int`<br />read/write | Armour upgrade level. The engine's setter only ever raises a soldier's armour, so a downgrade does not take. |
| `army` | `armyStruct?`<br />read/write | The stack this unit belongs to. Writing TRANSFERS the unit, unhooking it from the old stack's list so that both stacks stay consistent. |
| `attackInBattle` | `int`<br />read/write | Base attack plus weapon upgrades, as used in combat. Battle only. |
| `battlePosX` | `float`<br />read/write | The unit's formation origin on the battlefield. ⚠ Writing it TELEPORTS the unit and clears its order queue - exactly what `immediatePlace` does, and the only thing a coordinate write can mean, since the origin is re-derived from the men on every update. Battle only. |
| `battlePosY` | `float`<br />read/write | Height. Refused as a write: this is the GROUND height under the formation origin, sampled from the terrain, so there is no altitude to hold a unit at - write `battlePosX` / `battlePosZ` and the height follows the ground. Battle only. |
| `battlePosZ` | `float`<br />read/write | See `battlePosX`. Battle only. |
| `canBeSeen` | `bool`<br />read/write | Whether the enemy can see the unit. Writing true also latches `hasBeenSeen`. Battle only. |
| `character` | `character?`<br />read/write | The named general whose bodyguard this unit is. Writing nil detaches. |
| `chargeBonus` | `int`<br />read/write | Charge attack bonus, 0-63. Masked to six bits on write. Battle only. |
| `chargeDecay` | `int`<br />read/write | How fast the charge bonus decays, 0-3. Masked to two bits on write. Battle only. |
| `combatStatus` | `int`<br />read/write | How the unit is doing in melee: 0 not in combat, 1 winning big .. 7 losing big. LIFETIME: the combat pass re-derives it from the last few seconds of kills and losses on every update, so a written value is what the UI and the AI see for that tick. Battle only. |
| `crusade` | `crusadeStruct?`<br />read/write | The crusade this unit has joined, or nil. Medieval II only. A unit on a JIHAD reads nil here - the engine hangs both holy wars off one pointer, so this tests the type. Writing joins or (with nil) abandons properly: the unit is registered with the crusade and its named general goes with it. Refused if the Pope has not called a crusade yet, or for a ship. |
| `crusadeState` | `int`<br />read/write | The unit's crusade participation state: 0 not crusading, 1 crusading, -1 crusading and due to disband. Medieval II only. Writing dispatches onto the engine's own join / abandon pair, so the crusade's listener list stays right. ⚠ Writing -1 to a unit that HAS a named general lands on 0 instead - that is the engine's rule. |
| `currentAmmo` | `int`<br />read/write | Missiles left across the unit. Clamped to `maxAmmo` - raise that first to go above the starting stock. An artillery unit's stock is spread across its engines, remainder onto the first ones; a siege infantry unit's goes into the engine it is pushing. The stock is seeded from the EDU when the battle opens. Battle only. |
| `dead` | `bool`<br />read/write | Whether the unit is in its army's dead list. Rome caches no such flag and computes it from the soldier count, so the write is refused there. |
| `eduEntry` | `eduEntry?`<br />read/write | The unit's EDU record. Writing it retypes the unit, which also re-derives its soldier data, movement points and ration stock. |
| `engagedUnitsNum` | `int`<br />read/write | Enemy units in contact - the same list as `nearbyEnemyUnitsNum`, under EOP's second name for it, with the same shrink-only write. Battle only. |
| `exp` | `int`<br />read/write | Experience, 0-9. Written down to every soldier and then re-derived - setting the unit-level average alone is undone by the next replenish. |
| `fatigue` | `int`<br />read/write | Fatigue as a 6-step level (0 fresh .. 5 most tired), not a raw counter. The unit-level number is the average over the men, so the write goes to every man AND to the average - including each man's hidden fatigue-point counter, without which the next tick walks him straight back. Battle only. |
| `flankLeftState` | `int`<br />read/write | See `flankRightState`. Battle only. |
| `flankLeftThreat` | `unit?`<br />read/write | See `flankRightThreat`. Battle only. |
| `flankRearState` | `int`<br />read/write | See `flankRightState`. Battle only. |
| `flankRearThreat` | `unit?`<br />read/write | See `flankRightThreat`. Battle only. |
| `flankRightState` | `int`<br />read/write | 0 threatened, 1 open, 2 secure. LIFETIME: the flank pass rewrites all six flank fields from the unit's extents and its neighbours on every update, so a value written from a handler holds until then - which is long enough for the morale pass that runs right after it to see it. Battle only. |
| `flankRightThreat` | `unit?`<br />read/write | The unit threatening that flank, or nil for nothing there. Same lifetime as `flankRightState`. Battle only. |
| `formationAttBonus` | `int`<br />read/write | Extra hit chance from the current formation. Battle only. |
| `formationDefBonus` | `int`<br />read/write | Extra armour from the current formation. Battle only. |
| `generalsBonus` | `int`<br />read/write | The general's bonus applied to this unit. Battle only. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasBeenSeen` | `bool`<br />read/write | Whether the enemy has ever seen the unit. A latch `canBeSeen` sets and only a new battle clears - and, as it turns out, one nothing in either port reads back, so a script owns it outright, including clearing it. Battle only. |
| `hasTargets` | `bool`<br />read/write | Whether the unit has an attack target. Writing false drops the target by halting the unit; writing true is refused, since a target has to be a unit and this write carries none - use `attackUnit`. Battle only. |
| `holyInspired` | `bool`<br />read/write | Whether the unit is near a great cross. Medieval II only. Battle only. |
| `ID` | `int`<br />read/write | The unit's stable id, 0 once it is defunct. Refused as a write, and the only refusal on this type that is about the field rather than the call: the id is a key. UNIT_DB owns the number space, 0 means defunct, and the id doubles as the tick the unit does its expensive update on - so writing it desynchronises a multiplayer battle. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `inFormation` | `bool`<br />read/write | Whether every man is close enough to his slot. Writing goes through the engine's own setter, so the formation combat bonuses and the men's own flags move with it. LIFETIME: re-derived from the average soldier displacement on every update. Battle only. |
| `inPlayableArea` | `bool`<br />read/write | Whether this reinforcement has marched on. Medieval II only; reads true in Rome, which has no such latch. Battle only. |
| `isCloseFormation` | `int`<br />read/write | Close rather than loose spacing. Writing re-spaces the formation. Battle only. |
| `isCrusading` | `bool`<br />read-only | Whether the unit has joined a crusade OR a jihad; unlike `crusade` it does not distinguish the two. Always false in Rome. |
| `isHalted` | `bool`<br />read/write | Whether the unit has no order queued. Writing true halts it; writing false is refused, since un-halting means giving an order and this write carries no destination - use `moveToPosition` or `attackUnit`. Battle only. |
| `isHidden` | `bool`<br />read/write | Whether the unit is hidden. The write is refused outside a battle, because the flag lives in the battle block. Battle only. |
| `isInfighting` | `bool`<br />read/write | Whether the unit is infighting. Medieval II only. Writing true requests it (the engine may refuse - a unit taking casualties will not start); writing false stops it now, the same way the engine's own countdown running out does. Battle only. |
| `isInGateHouseCount` | `int`<br />read/write | Gatehouse tunnels this unit occupies. Refused as a write for the same reason as `isOnWallsCount`. Battle only. |
| `isInTowerCount` | `int`<br />read/write | Siege-tower platforms this unit occupies. Refused as a write for the same reason as `isOnWallsCount`. Battle only. |
| `isMercenary` | `bool`<br />read/write | Whether this instance was hired as a mercenary. Distinct from the EDU type flag, which is a property of the type. |
| `isOnWallsCount` | `int`<br />read/write | Wall platforms this unit occupies. The write is refused: this is a tally of where the men are standing, rebuilt from their positions at the start of every update, and an entry names a wall a count cannot. Move the men. Battle only. |
| `lastTargetCoordX` | `float`<br />read/write | Where the unit's current move order ends. Writing RE-ISSUES that order to the new point, keeping the facing, formation, spacing and frontage it already asked for - the destination comes with a bounding box the pathfinder tests against, so it cannot be moved on its own. Refused when the unit has no move order to redirect. Battle only. |
| `lastTargetCoordY` | `float`<br />read/write | See `lastTargetCoordX`. Battle only. |
| `maxAmmo` | `int`<br />read/write | Missiles the unit started with, and the ceiling `currentAmmo` is clamped to; lowering it drags the current stock down too. ⚠ For ARTILLERY the maximum is reported as one engine's capacity times the engine count, so the value written is rounded DOWN to a multiple of that count. Battle only. |
| `moraleLevel` | `int`<br />read/write | Morale as a 7-step state (0 berserk, 2 high, 5 wavering, 6 routing). Writing LOCKS the morale there, which is the only write that sticks: a plain field write would be overwritten on the next update. Battle only. |
| `movePoints` | `float`<br />read/write | Campaign movement points left this turn. Writing rebuilds the pools of the army's general and of the admiral carrying the army, which undoes a value forced through `movePointsArmy` or `movePointsMaxArmy`, and re-plans their queued multi-turn moves as `character.movePoints` does - the order is dropped if the destination can no longer be reached. Campaign only. |
| `nearbyEnemyUnitsNum` | `int`<br />read/write | Enemy units in close proximity, at most 4. Same shrink-only write as `nearbyFriendlyUnitsNum`. Battle only. |
| `nearbyFriendlyUnitsNum` | `int`<br />read/write | Friendly units in close proximity, at most 4. Rebuilt from the unit tree every few ticks. Writing a SMALLER number drops that many contacts off the end of the list; growing it is refused, because a contact names a specific unit and a count names none. Battle only. |
| `retrainingSettlement` | `settlementStruct?`<br />read/write | The settlement retraining this unit, or nil. Campaign only. |
| `siegeEngineNum` | `int`<br />read-only | How many siege engines this unit is carrying, 0 for anything that is not infantry or artillery. Battle only. |
| `soldierCountBattleMap` | `int`<br />read/write | Men still alive on the battlefield. Writing FEWER kills the tail men through the engine's own casualty path - die animation, morale, the army and the group all told - so the count lands there at once in Rome and a tick or two later in Medieval II, once the men have fallen. Growing is refused: a battle soldier needs an id, a formation slot, a model and a grid proxy, and only the battle setup builds those. Battle only. |
| `soldierCountStratMap` | `int`<br />read/write | Men in the unit on the campaign map. Writing 0 or less kills the unit; growing replenishes; shrinking removes soldiers one by one, because the count is the live length of the soldier array and simply truncating it would leave the array reading past its end. |
| `soldierCountStratMapMax` | `int`<br />read-only | The type's full strength at the current unit-size setting. |
| `soldiersFled` | `int`<br />read/write | Men who have fled the battlefield. A plain tally with one consumer: a unit that dies with this non-zero is reported as having LEFT the battle rather than been destroyed. LIFETIME: zeroed when the battle opens and bumped as men run; nothing recomputes it. Battle only. |
| `specialAbilityActive` | `bool`<br />read/write | Whether the unit's special ability is running. Battle only. |
| `stakesUsed` | `bool`<br />read/write | Whether the unit has planted its stakes. Medieval II only. Battle only. |
| `supplies` | `int`<br />read/write | The unit's ration stock - the supplies on hand, not the per-turn consumption. Clamped to what the type can carry. LIFETIME: one turn's food comes off it at the end of every turn and a retype re-seeds it, so a value written from a turn-start handler holds for that turn. Campaign only. |
| `towersUnderFireFromCount` | `int`<br />read/write | Buildings currently shooting at this unit, missiles and artillery both - the two are summed, so that this agrees with `isUnderFire`. The write is refused: each entry names the building that fired and carries its own countdown, and the list is fed by missiles landing, not by a number. Battle only. |
| `unableToFire` | `bool`<br />read/write | Whether the last fire order failed - out of ammo, target obstructed. Medieval II only. Battle only. |
| `unit` | `unit?`<br />read/write | `unitPositionData.unit` - the back-reference, which is this unit. |
| `unitGroup` | `unitGroup?`<br />read/write | The unit group this unit is in. Writing adds it to a group (and marks it script-controlled); writing nil removes it. Battle only. |
| `unitPositionData` | `unit?`<br />read-only | Hands back the unit itself - its members are registered directly on `unit`, so `unit.unitPositionData.engagedUnitsNum` and `unit.engagedUnitsNum` are the same read. |
| `unitStats` | `unit?`<br />read-only | Hands back the unit itself - the seven stat members are registered directly on `unit`, so `unit.unitStats.chargeBonus` and `unit.chargeBonus` are the same read. |
| `unitsUnderFireFromCount` | `int`<br />read/write | Units currently shooting at this unit, missiles and artillery both. See `towersUnderFireFromCount`, including for why the write is refused. Battle only. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `weaponLVL` | `int`<br />read/write | Weapon upgrade level. Same only-raises caveat as `armourLVL`. |

## Methods

### attackBuilding

```
unit:attackBuilding(building: buildingBattle) -> bool
```

Order a unit with the right equipment to attack a battle building, docking towers and ladders included. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `buildingBattle` |  |

**Returns** `bool`

### attackClosestUnit

```
unit:attackClosestUnit(angle: int, run: bool) -> bool
```

Sweep an arc in front of the unit and attack the nearest enemy in it. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `angle` | `int` | the half-arc, in degrees. |
| `run` | `bool` |  |

**Returns** `bool` — false when nothing was found.

### attackUnit

```
unit:attackUnit(targetUnit: unit, run: bool) -> bool
```

Order the unit to attack another. A missile unit out of ammo attacks with its secondary weapon, same as the engine's own script command. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetUnit` | `unit` |  |
| `run` | `bool` |  |

**Returns** `bool`

### changeFormation

```
unit:changeFormation(formationType: int) -> bool
```

Change the unit's formation. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `formationType` | `int` | a `formationType` value. |

**Returns** `bool`

### collectEngine

```
unit:collectEngine(engineIndex: int) -> bool
```

Order the unit to pick up one of its siege engines. Takes the engine's index - the same index `getSiegeEngine` uses. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `engineIndex` | `int` | 0 .. siegeEngineNum-1. |

**Returns** `bool`

### deployStakes

```
unit:deployStakes() -> bool
```

Plant stakes. Retracts an existing field first. Medieval II only - Rome has no stakes ability. Battle only.

**Returns** `bool`

### destroy

```
unit:destroy() -> bool
```

Remove this unit from its army and delete it. The reference is dead afterwards and every row on it reads nil, so drop it. Refused for a unit that is not in an army.

**Returns** `bool` — True when it was destroyed.

### getActionStatus

```
unit:getActionStatus() -> string
```

What the unit is doing, as a string: idling, hiding, taunting, celebrating, ready, reforming, moving, withdrawing, missiles_firing, missiles_reloading, charging, fighting, pursuing, routing, fighting_backs_to_the_walls, running_amok, go_berserk, rallying, dead, leaving_battle, entering_battle, left_battle, bracing, infighting. Rome never reports the last two. Battle only.

**Returns** `string`

### getActionStatusInt

```
unit:getActionStatusInt() -> int
```

The same value as an index into that list. Faster than the string. Battle only.

**Returns** `int`

### getActionType

```
unit:getActionType() -> int?
```

⚠ Always nil, and logged once. It would be a per-order action code read out of the unit's target array; orders here are a task stack, not a target array with an action tag, and the numbers `getActionStatusInt` reports come from a DIFFERENT enum - handing those back would look valid and mean something else. Use `getActionStatusInt()`. Battle only.

**Returns** `int?` — nil, always.

### getEngagedUnit

```
unit:getEngagedUnit(index: int) -> unit?
```

An engaged enemy unit by index, 0-based. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `unit?`

### getFormation

```
unit:getFormation() -> int
```

The unit's current formation type, or -1 outside a battle. Battle only.

**Returns** `int`

### getMountClass

```
unit:getMountClass() -> int
```

The unit's mount class.

**Returns** `int`

### getNearbyEnemyUnit

```
unit:getNearbyEnemyUnit(index: int) -> unit?
```

A nearby enemy unit by index, 0-based. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `unit?` — nil when out of range.

### getNearbyFriendlyUnit

```
unit:getNearbyFriendlyUnit(index: int) -> unit?
```

A nearby friendly unit by index, 0-based. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `unit?` — nil when out of range.

### getSiegeEngine

```
unit:getSiegeEngine(index: int) -> siegeEngineStruct?
```

A siege engine this unit is carrying, by index, 0-based. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. siegeEngineNum-1. |

**Returns** `siegeEngineStruct?` — nil when out of range.

### getTargetUnit

```
unit:getTargetUnit() -> unit?
```

The unit this one is attacking. Battle only.

**Returns** `unit?` — nil when none.

### getUnitUnderFireFrom

```
unit:getUnitUnderFireFrom(index: int) -> unit?
```

A unit currently shooting at this one, by index. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `unit?`

### halt

```
unit:halt() -> bool
```

Stop whatever the unit is doing. Battle only.

**Returns** `bool`

### hasAttribute

```
unit:hasAttribute(attributeName: string) -> bool
```

Whether the unit's EDU record carries an attribute.

| Parameter | Type | Description |
| --- | --- | --- |
| `attributeName` | `string` | e.g. "sea_faring". |

**Returns** `bool`

### hasBattleProperty

```
unit:hasBattleProperty(property: int) -> bool
```

Whether guard mode / fire at will / skirmish is on. The mask is bit-for-bit the engine's own melee state. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `property` | `int` | 1 guard mode, 2 fire at will, 4 skirmish. |

**Returns** `bool`

### immediatePlace

```
unit:immediatePlace(xCoord: float, yCoord: float, angle: int, width: int) -> bool
```

Teleport the unit into position, clearing its order queue. Refused for a dead or out-of-control unit. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |
| `angle` | `int` | degrees. |
| `width` | `int` | frontage in men, 0 to leave it alone. |

**Returns** `bool`

### isEngaged

```
unit:isEngaged() -> bool
```

Whether the unit has an enemy in contact. Battle only.

**Returns** `bool`

### isFiring

```
unit:isFiring() -> bool
```

Whether the unit is firing or reloading missiles. Battle only.

**Returns** `bool`

### isIdle

```
unit:isIdle() -> bool
```

Whether the action status is idling, hiding, taunting, celebrating or ready - that is, `getActionStatusInt() < 5`. Battle only.

**Returns** `bool`

### isMovingFastSet

```
unit:isMovingFastSet() -> bool
```

Whether the unit is set to run. Battle only.

**Returns** `bool`

### isOnWalls

```
unit:isOnWalls() -> bool
```

Whether any of the unit is on a wall, in a tower or in a gatehouse. Battle only.

**Returns** `bool`

### isUnderFire

```
unit:isUnderFire() -> bool
```

Whether anything is shooting at the unit - missile towers, missile units, artillery towers or artillery units, all four together. Battle only.

**Returns** `bool`

### kill

```
unit:kill() -> bool
```

Remove the unit from its stack and destroy it. ⚠ If it is a named general's bodyguard the general dies with it.

**Returns** `bool`

### moveRelative

```
unit:moveRelative(xCoord: float, yCoord: float, run: bool) -> bool
```

Order the unit to a position relative to its own facing and formation front. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveToMissileRange

```
unit:moveToMissileRange(targetUnit: unit, run: bool) -> bool
```

Move until the target is exactly at primary missile range. Does nothing when already inside it. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetUnit` | `unit` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveToOrientation

```
unit:moveToOrientation(xCoord: float, yCoord: float, widthInMen: int, angle: int, run: bool) -> bool
```

Order the unit to a position with a given frontage and facing. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |
| `widthInMen` | `int` | 0 to leave the frontage alone. |
| `angle` | `int` | degrees. |
| `run` | `bool` |  |

**Returns** `bool`

### moveToPosition

```
unit:moveToPosition(xCoord: float, yCoord: float, run: bool) -> bool
```

Order the unit to a battlefield position. Issue-and-return: true means the order was accepted, not that the unit has arrived. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### releaseUnit

```
unit:releaseUnit() -> bool
```

Hand the unit back to whoever should be driving it. Battle only.

**Returns** `bool`

### setBattleProperty

```
unit:setBattleProperty(property: int, value: bool) -> bool
```

Turn one of guard mode / fire at will / skirmish on or off. Inside a battle this goes through the order queue so the unit reacts; outside one it is set directly. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `property` | `int` |  |
| `value` | `bool` |  |

**Returns** `bool`

### setMovingFastSet

```
unit:setMovingFastSet(movingFastSet: bool) -> bool
```

Set the unit to run or walk. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `movingFastSet` | `bool` |  |

**Returns** `bool`

### setParams

```
unit:setParams(exp: int, armor: int, weapon: int) -> bool
```

Set experience, armour and weapon in one call and recompute the combat totals.

| Parameter | Type | Description |
| --- | --- | --- |
| `exp` | `int` |  |
| `armor` | `int` |  |
| `weapon` | `int` |  |

**Returns** `bool` — false when any of the three was refused.

### taunt

```
unit:taunt() -> bool
```

Make the unit taunt. Battle only.

**Returns** `bool`

### turn

```
unit:turn(angle: int, isRelative: bool) -> bool
```

Turn to an absolute angle, or by one relative to the current facing. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `angle` | `int` | degrees. |
| `isRelative` | `bool` |  |

**Returns** `bool`

### useSpecialAbility

```
unit:useSpecialAbility(heroOnly: bool) -> bool
```

Use the unit's special ability. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `heroOnly` | `bool` | true refuses when the unit has no ability. |

**Returns** `bool`
