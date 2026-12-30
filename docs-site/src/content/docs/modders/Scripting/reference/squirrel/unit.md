---
title: "Unit"
description: "One unit inside an army."
slug: modders/scripting/reference/squirrel/unit
titleCaseHeadings: false
---

One unit inside an army. Held as a generation-counted handle, so a reference to a destroyed unit reads as null.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `actionStatus` | `int`<br />read-only | The same as an index. Faster. Battle only. |
| `actionStatusName` | `string`<br />read-only | What the unit is doing, as a name. Battle only. |
| `actionType` | `int?`<br />read-only | ⚠ Always null. It would be a per-order action code read out of the unit's target array; orders here are a task stack, and the numbers actionStatus reports come from a different scale. Use actionStatus. Battle only. |
| `aiData` | `UnitAiData?`<br />read-only | What the battle AI is currently thinking about this unit. Null unless the unit is under battle-AI control. Battle only. |
| `ammo` | `int`<br />read/write | Missiles left across the unit, clamped to ammoMax. An artillery unit's stock is spread across its engines; a siege infantry unit's goes into the engine it is pushing. Battle only. |
| `ammoMax` | `int`<br />read/write | Missiles the unit started with, and the ceiling ammo is clamped to; lowering it drags the current stock down. ⚠ For artillery it is one engine's capacity times the engine count, so a write is rounded down to a multiple of that. Battle only. |
| `angle` | `float`<br />read/write | Facing, in degrees. Battle only. |
| `armourInBattle` | `int`<br />read/write | Base armour plus armour upgrades. Battle only. |
| `armourLevel` | `int`<br />read/write | Armour upgrade level. The engine's setter only raises, never lowers. |
| `army` | `Army?`<br />read/write | The stack this unit belongs to. Writing TRANSFERS it, unhooking it from the old stack's list. |
| `attackInBattle` | `int`<br />read/write | Base attack plus weapon upgrades, as used in combat. Battle only. |
| `battleStatus` | `int`<br />read-only | What the unit is doing, as a MASK of Enum.BattleStatus bits - several are set at once, which is why the card shows more than one status icon. Test with `status & Enum.BattleStatus.routing`. Battle only. |
| `canBeSeen` | `bool`<br />read/write | Whether the enemy can see the unit. Writing true also latches hasBeenSeen. Battle only. |
| `canBeSelected` | `bool`<br />read-only | The engine's own rule for whether this card may be clicked: false while the unit is running amok, or infighting in Medieval. It is ADVISORY - unit.select does not consult it, so a rack that honours it must also drop the unit from its own selection, as the native card does. It says nothing about ownership, so AND it with your own side test. Always true for a unit that is not in a battle - the campaign card has no such rule. |
| `canDisband` | `int`<br />read-only | 0 when the unit can be disbanded right now, otherwise why not: 1 in battle, 2 carries a named general, 3 its army is besieging, 4 mid-exchange, 5 on a docked ship, 6 not on land, 7 unexplained. Ownership is not part of it - the native button is also greyed for another faction's unit. Campaign only. |
| `cardPath` | `string`<br />read-only | The card portrait this unit actually shows, with its armour tier, named-general override and rebel remap applied. unitType.cardPath answers none of those. |
| `chargeBonus` | `int`<br />read/write | Charge attack bonus, 0-63. Battle only. |
| `chargeDecay` | `int`<br />read/write | How fast the charge bonus decays, 0-3. Battle only. |
| `combatStatus` | `int`<br />read/write | How the unit is doing in melee: 0 not in combat, 1 winning big .. 7 losing big. The combat pass re-derives it from the last few seconds of kills and losses on every update, so a written value is what the UI and the AI see for that tick. Battle only. |
| `commandingGeneralPresent` | `bool`<br />read-only | Whether that general is the one commanding the battlefield. Gold star when true, silver when not. Battle only. |
| `controlStatus` | `int`<br />read/write | Who drives this unit: 0 player, 1 AI, 2 script, 3 formerly-scripted. |
| `cost` | `int`<br />read-only | What recruiting this unit would cost: the type's scaled campaign cost, pro rata to the men left. Medieval II only; Rome logs and reads 0. |
| `crusade` | `Crusade?`<br />read/write | The crusade this unit has joined, or null. A unit on a jihad reads null - both hang off one engine pointer, so this tests the type. Writing joins; writing null abandons. Medieval II only. |
| `crusadeState` | `int`<br />read/write | Crusade participation state: 0 none, 1 crusading, -1 crusading and due to disband. Medieval II only. Writing dispatches onto the engine's own join / abandon pair. ⚠ Writing -1 to a unit that HAS a named general lands on 0 - that is the engine's rule. |
| `currentAmmo` | `int`<br />read-only | Exactly what the native card's ammo bar fills from - the current weapon's stock. `ammo` is the unit's WHOLE stock, which for artillery sums its engines; the native bar does not use that, so neither should a card drawn to match. Battle only. |
| `currentAmmoMax` | `int`<br />read-only | The full value the bar divides by, same pair. Battle only. |
| `destinationX` | `float`<br />read/write | Where the current move order ends. Writing RE-ISSUES that order to the new point, keeping the facing, formation, spacing and frontage it already asked for; the destination carries a bounding box the pathfinder tests, so it cannot move on its own. Refused when the unit has no move order. Battle only. |
| `destinationY` | `float`<br />read/write | See destinationX. Battle only. |
| `displayedSoldiers` | `int`<br />read-only | The number printed on the card - neither `soldiers` nor `soldiersInBattle`. Out of battle it counts every man, officer and animal; in battle it counts the living. |
| `engagedCount` | `int`<br />read/write | Enemy units in contact - the same list as nearbyEnemyCount, with the same shrink-only write. Battle only. |
| `experience` | `int`<br />read/write | Experience 0-9. Written down to every soldier and then re-derived, which is the only way it sticks. |
| `fatigue` | `int`<br />read/write | Fatigue as a 6-step level, 0 fresh .. 5 most tired. The unit value is the average over the men, so the write goes to every man as well - including his hidden fatigue-point counter, without which the next tick walks him straight back. Battle only. |
| `firingProjectileType` | `int`<br />read-only | Which shot this unit's siege engines are loaded with, as an Enum.ProjectileType value, or -1 when it has no engine or the engine has no shot. Medieval answers for the ammo stack currently selected, which is how a card knows to colour the bar for cow carcasses or grapeshot. Battle only. |
| `flankLeftState` | `int`<br />read/write | See flankRightState. Battle only. |
| `flankLeftThreat` | `Unit?`<br />read/write | See flankRightThreat. Battle only. |
| `flankRearState` | `int`<br />read/write | See flankRightState. Battle only. |
| `flankRearThreat` | `Unit?`<br />read/write | See flankRightThreat. Battle only. |
| `flankRightState` | `int`<br />read/write | 0 threatened, 1 open, 2 secure. The flank pass rewrites all six flank fields from the unit's extents and its neighbours on every update, so a written value holds until then - long enough for the morale pass that runs right after it. Battle only. |
| `flankRightThreat` | `Unit?`<br />read/write | The unit threatening that flank, or null for nothing there. Same lifetime as flankRightState. Battle only. |
| `formationAttBonus` | `int`<br />read/write | Extra hit chance from the current formation. Battle only. |
| `formationDefBonus` | `int`<br />read/write | Extra armour from the current formation. Battle only. |
| `formationType` | `int`<br />read-only | The unit's current formation type, or -1 outside a battle. Battle only. |
| `general` | `Character?`<br />read/write | The named general whose bodyguard this is. Writing null detaches. |
| `generalsBonus` | `int`<br />read/write | The general's bonus applied to this unit. Battle only. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `group` | `UnitGroup?`<br />read/write | The unit group this unit is in. Writing null removes it. Battle only. |
| `groupId` | `int`<br />read-only | The control group this unit is in, 0-based as the engine stores it and drawn as id + 1, or -1 when it is in none. Resolved from the unit's own card, so it is safe to ask for a unit the native rack never built a card for. |
| `hasBeenSeen` | `bool`<br />read/write | Whether the enemy has ever seen the unit. A latch canBeSeen sets and only a new battle clears - and one nothing in the engine reads back, so a script owns it, clearing included. Battle only. |
| `hasExpendableAmmo` | `bool`<br />read-only | Whether the primary weapon spends ammo - the gate on drawing an ammo bar at all. |
| `hasMarchedOn` | `bool`<br />read/write | Whether this reinforcement has entered the playable area. Medieval II only. Battle only. |
| `hasTargets` | `bool`<br />read/write | Whether the unit has an attack target. Writing false drops the target by halting the unit; writing true is refused, since a target has to be a unit - use attack. Battle only. |
| `holyInspired` | `bool`<br />read/write | Whether the unit is near a great cross. Medieval II only. Battle only. |
| `id` | `int`<br />read-only | The unit's stable id, 0 once it is defunct. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `infoPath` | `string`<br />read-only | The unit info picture this unit actually shows, with its armour tier and rebel remap applied - the same path form as cardPath and unitType.infoPath. "" when nothing resolves. |
| `inFormation` | `bool`<br />read/write | Whether every man is close enough to his slot. Writing goes through the engine's own setter, so the formation combat bonuses and the men's flags move with it; re-derived from the average displacement on the next update. Battle only. |
| `inGateHouseCount` | `int`<br />read-only | Gatehouse tunnels occupied. Read-only, as onWallsCount. Battle only. |
| `inTowerCount` | `int`<br />read-only | Siege-tower platforms occupied. Read-only, as onWallsCount. Battle only. |
| `isArtilleryReloading` | `bool`<br />read-only | Whether any of this unit's siege engines is reloading. Artillery keeps its reload timer on the ENGINE, so missileReloadFraction is silent about it and the native card watches the engines instead. Battle only. |
| `isCloseFormation` | `bool`<br />read/write | Close rather than loose spacing. Writing re-spaces the formation. Battle only. |
| `isCrusading` | `bool`<br />read-only | Whether the unit has joined a crusade or a jihad. |
| `isDead` | `bool`<br />read-only | Whether the unit has no men left. |
| `isEngaged` | `bool`<br />read-only | Whether an enemy is in contact. Battle only. |
| `isFiring` | `bool`<br />read-only | Whether the unit is firing or reloading. Battle only. |
| `isFreeUpkeep` | `bool`<br />read-only | Whether this unit currently occupies one of its settlement's or fort's free-upkeep slots - the green card tint. NOT the unit type's 'may qualify' flag: it depends on garrison size and the building's allowance, so it changes as units come and go. False in the field. Campaign only. |
| `isGeneralUnit` | `bool`<br />read-only | Whether this unit carries a general - the card draws a star for it. |
| `isHalted` | `bool`<br />read/write | Whether no order is queued. Writing true halts the unit. Battle only. |
| `isHidden` | `bool`<br />read/write | Whether the unit is hidden. Battle only. |
| `isIdle` | `bool`<br />read-only | Whether the unit is idling, hiding, taunting, celebrating or ready. Battle only. |
| `isInfighting` | `bool`<br />read/write | Whether the unit is infighting. Medieval II only. Writing true requests it (a unit taking casualties will not start); writing false stops it now, the same way the engine's own countdown running out does. Battle only. |
| `isMercenary` | `bool`<br />read/write | Whether this instance was hired as a mercenary. |
| `isOnWalls` | `bool`<br />read-only | Whether any of it is on a wall, tower or gatehouse. Battle only. |
| `isRunning` | `bool`<br />read-only | Whether the unit is set to run. Battle only. |
| `isSelected` | `bool`<br />read-only | Whether this unit is in the current selection. The same answer whether it was picked on the battlefield or on the card rack - a card is a view of the unit, not the other way round. |
| `isUnderFire` | `bool`<br />read-only | Whether anything is shooting at it - missile or artillery, tower or unit. Battle only. |
| `missileReloadFraction` | `float`<br />read-only | -1 when the unit has no missile weapon at all, else 0 just fired .. 1 ready; artillery engines keep their own timers. Battle only. |
| `morale` | `int`<br />read/write | Morale as a 7-step state, 0 berserk .. 6 routing. Writing LOCKS it there - the only write that survives the next tick. Battle only. |
| `moraleBonus` | `int`<br />read-only | The unit's permanent morale bonus, on top of its type's morale. |
| `mortalityRate` | `float`<br />read-only | Average deaths per second over the last twelve seconds. The card turns its soldier count red above 0.01 and flashes it above 1. Battle only. |
| `mountClass` | `int`<br />read-only | The unit's mount class. |
| `movePoints` | `float`<br />read/write | Campaign movement points left. Writing rebuilds the pools of the army's general and of the admiral carrying the army, which undoes a value forced through `movementPointsWithArmy` or `movementPointsPerTurnWithArmy`, and re-plans their queued multi-turn moves as `character.movementPoints` does - the order is dropped if the destination can no longer be reached. Campaign only. |
| `name` | `string`<br />read/write | The unit's custom (legion) name. Nothing populates it at recruit time, so it reads "" unless a script or a save set it. |
| `nearbyEnemyCount` | `int`<br />read/write | Enemy units in close proximity, max 4. Same shrink-only write as nearbyFriendlyCount. Battle only. |
| `nearbyFriendlyCount` | `int`<br />read/write | Friendly units in close proximity, max 4, rebuilt from the unit tree every few ticks. Writing a SMALLER number drops that many contacts off the end; growing is refused, because a contact names a unit and a count names none. Battle only. |
| `onWallsCount` | `int`<br />read-only | Wall platforms this unit occupies. Read-only: a tally of where the men are standing, rebuilt from their positions at the start of every update, and an entry names a wall a count cannot. Move the men. Battle only. |
| `rations` | `int`<br />read/write | The unit's ration stock, clamped to what the type can carry. A turn's food comes off it at the end of every turn and a retype re-seeds it, so a written value holds for that turn. Campaign only. |
| `retrainingSettlement` | `Settlement?`<br />read/write | The settlement retraining this unit. Campaign only. |
| `siegeEngineCount` | `int`<br />read-only | Siege engines this unit carries. Battle only. |
| `soldiers` | `int`<br />read/write | Men on the campaign map. Writing 0 or less kills the unit; growing replenishes; shrinking removes soldiers properly rather than truncating a count. |
| `soldiersFled` | `int`<br />read/write | Men who have fled the battlefield. A plain tally with one consumer: a unit that dies with this non-zero counts as having left rather than been destroyed. Battle only. |
| `soldiersInBattle` | `int`<br />read/write | Men still alive on the battlefield. Writing fewer kills the tail men through the engine's own casualty path - die animation, morale, army and group all told - so in Medieval II the count lands a tick or two later, once they have fallen. Growing is refused: a battle soldier needs an id, a formation slot, a model and a grid proxy, and only the battle setup builds those. Battle only. |
| `soldiersMax` | `int`<br />read-only | The type's full strength at the current size setting. |
| `specialAbility` | `int`<br />read-only | Which special ability this unit has, as an Enum.SpecialAbility value. 0 (none) for most units. |
| `specialAbilityActive` | `bool`<br />read/write | Whether the special ability is running. Battle only. |
| `stakesUsed` | `bool`<br />read/write | Whether the stakes are planted. Medieval II only. Battle only. |
| `totalHealth` | `int`<br />read-only | Living hit points of the whole unit - every man, plus his mount for cavalry, officers excluded. On a single_entity unit (an elephant, a siege engine) this is the one creature's health, which is what the native unit tooltip shows. 0 for a unit that is not in the running battle. Battle only. |
| `towersFiringAtCount` | `int`<br />read-only | Buildings shooting at this unit, missiles and artillery both. Read-only: each entry names the building that fired and carries its own countdown, and the list is fed by missiles landing, not by a number. Battle only. |
| `type` | `UnitType?`<br />read/write | The unit's EDU record. Writing it retypes the unit and re-derives its soldier data, movement points and rations. |
| `unableToFire` | `bool`<br />read/write | Whether the last fire order failed. Medieval II only. Battle only. |
| `unitsFiringAtCount` | `int`<br />read-only | Units shooting at this unit, missiles and artillery both. Read-only, as towersFiringAtCount. Battle only. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `wages` | `int`<br />read-only | This unit's campaign upkeep per turn: the type's scaled upkeep, pro rata to the men left, with the crusade upkeep modifier while crusading. The figure the info scroll prints. |
| `weaponLevel` | `int`<br />read/write | Weapon upgrade level. Only raises, as above. |
| `x` | `float`<br />read/write | The unit's formation origin. ⚠ Writing it TELEPORTS the unit and clears its order queue, exactly as placeAt does - the origin is re-derived from the men on every update, so nothing gentler could hold. Battle only. |
| `y` | `float`<br />read-only | Height - the ground under the formation origin, so there is nothing to write: set x / z and the height follows the terrain. Battle only. |
| `z` | `float`<br />read/write | See x. Battle only. |

## Methods

### attackBuilding

```
Unit.attackBuilding(building: BuildingBattle) -> bool
```

Attack a battle building, docking towers and ladders included. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `building` | `BuildingBattle` |  |

**Returns** `bool`

### attackClosest

```
Unit.attackClosest(arcDegrees: float, run: bool) -> bool
```

Sweep an arc in front and attack the nearest enemy in it. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `arcDegrees` | `float` | the half-arc. |
| `run` | `bool` |  |

**Returns** `bool` — false when nothing was found.

### attackUnit

```
Unit.attackUnit(target: Unit, run: bool) -> bool
```

Attack another unit. A missile unit out of ammo uses its secondary weapon. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Unit` |  |
| `run` | `bool` |  |

**Returns** `bool`

### battleStats

```
Unit.battleStats() -> table
```

This unit's own tally for the battle it is in: { soldiersStart, killed, prisoners }. Every number is zero outside a battle, and soldiersStart is what the unit deployed with rather than its type's size. Battle only.

**Returns** `table` — { soldiersStart, killed, prisoners }.

### canMergeWith

```
Unit.canMergeWith(other: Unit) -> bool
```

Would `other`'s soldiers fold into this unit on the campaign map? Both units must be the same type, neither may carry a named general, this one must be below full strength and the other must still have somebody left. mergeWith refuses whenever this answers false. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `other` | `Unit` | the unit that would be absorbed. |

**Returns** `bool`

### changeFormation

```
Unit.changeFormation(formationType: int) -> bool
```

Change the unit's formation. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `formationType` | `int` |  |

**Returns** `bool`

### collectEngine

```
Unit.collectEngine(engineIndex: int) -> bool
```

Order the unit to pick up one of its siege engines, by index. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `engineIndex` | `int` |  |

**Returns** `bool`

### deployStakes

```
Unit.deployStakes() -> bool
```

Plant stakes, retracting an existing field first. Medieval II only. Battle only.

**Returns** `bool`

### deselect

```
Unit.deselect() -> bool
```

Drop this unit from the selection, leaving the rest of it alone.

**Returns** `bool` — False if the unit has no card on the rack.

### disband

```
Unit.disband() -> bool
```

Disband the unit exactly as the info scroll's disband button does: men in a settlement go back to its population, and the local player's culture disband sound plays. Every reference to the unit reads null afterwards. Campaign only.

**Returns** `bool` — False, with the reason logged, when canDisband is not 0.

### engaged

```
Unit.engaged(index: int) -> Unit?
```

An engaged enemy unit. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Unit?`

### halt

```
Unit.halt() -> bool
```

Stop whatever the unit is doing. Battle only.

**Returns** `bool`

### hasAttribute

```
Unit.hasAttribute(attribute: string) -> bool
```

Whether the EDU record carries an attribute.

| Parameter | Type | Description |
| --- | --- | --- |
| `attribute` | `string` |  |

**Returns** `bool`

### hasBattleProperty

```
Unit.hasBattleProperty(property: int) -> bool
```

Whether guard mode / fire at will / skirmish is on. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `property` | `int` | An Enum.UnitBattleProperty value: guardMode, fireAtWill or skirmish. |

**Returns** `bool`

### infoText

```
Unit.infoText() -> table
```

The four lines the native battle unit-info box writes about this unit, translated by the engine's own mapping: { category, action, morale, fatigue }. `action` already carries how the fight is going while the unit is in melee. These come from the engine rather than a key table in script because the mappings fold several states onto one string, differ between the two games, and drift silently when a script copies them. Battle only.

**Returns** `table` — { category, action, morale, fatigue } - strings, possibly empty.

### infoVisibleTo

```
Unit.infoVisibleTo(faction: Faction, category: int) -> bool
```

Whether `faction` may see a category of this unit's info under the spying rules (owner sees all). `category` is an Enum.SpyInfo value - for a unit the ones that matter are numbers, experience, upgrades and stats.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` | the viewing faction. |
| `category` | `int` | An Enum.SpyInfo value. |

**Returns** `bool` — whether that category is visible to `faction`.

### isMonster

**M2EX only.**

```
Unit.isMonster() -> bool
```

Whether the unit consists of independent monster bodies.

**Returns** `bool`

### isValid

```
Unit.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### kill

```
Unit.kill() -> bool
```

Remove the unit from its stack and destroy it. A named general's bodyguard takes the general with it.

**Returns** `bool`

### mergeWith

```
Unit.mergeWith(other: Unit) -> bool
```

Fold `other`'s soldiers into this unit, as dragging its card onto this one does. The donor is emptied and destroyed when nothing is left of it, and its officers and mounts come across with the men. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `other` | `Unit` | the unit that is absorbed. |

**Returns** `bool` — False when the two would not merge.

### moveRelative

```
Unit.moveRelative(x: float, y: float, run: bool) -> bool
```

Move relative to the unit's own facing and front. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveTo

```
Unit.moveTo(x: float, y: float, run: bool) -> bool
```

Order the unit to a battlefield position. Issue-and-return: true means accepted, not arrived. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveToMissileRange

```
Unit.moveToMissileRange(target: Unit, run: bool) -> bool
```

Close to exactly primary missile range. Does nothing when already inside it. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Unit` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveToOrientation

```
Unit.moveToOrientation(x: float, y: float, widthInMen: int, angle: float, run: bool) -> bool
```

Move to a position with a given frontage and facing. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |
| `widthInMen` | `int` | 0 leaves it alone. |
| `angle` | `float` | degrees. |
| `run` | `bool` |  |

**Returns** `bool`

### nearbyEnemy

```
Unit.nearbyEnemy(index: int) -> Unit?
```

A nearby enemy unit. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Unit?`

### nearbyFriendly

```
Unit.nearbyFriendly(index: int) -> Unit?
```

A nearby friendly unit. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Unit?`

### orderAllowed

```
Unit.orderAllowed(command: int) -> bool
```

Whether this order is legal for this unit right now - what decides whether a hud button draws greyed out. Covers the unit's own predicate AND the command filter tutorials and scripted battles use to drop orders silently. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `command` | `int` | An Enum.UnitCommand value. |

**Returns** `bool` — True when the order would be taken.

### placeAt

```
Unit.placeAt(x: float, y: float, angle: float, widthInMen: int) -> bool
```

Teleport the unit into position, clearing its order queue. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |
| `angle` | `float` | degrees. |
| `widthInMen` | `int` | 0 leaves the frontage alone. |

**Returns** `bool`

### playSelectVoice

```
Unit.playSelectVoice() -> bool
```

Campaign only: the voice clicking this unit's native card makes when that selects it. select() is silent on the campaign map, so a script rack calls this for the card the player clicked, once it has become selected.

**Returns** `bool` — False off the campaign map, or if the unit has no card on the rack.

### release

```
Unit.release() -> bool
```

Hand the unit back to whoever should be driving it. Battle only.

**Returns** `bool`

### select

```
Unit.select(mode: int) -> bool
```

Select this unit. The mode is explicit because the engine's own selection path reads the live ctrl and shift keys, which a script click cannot supply.

| Parameter | Type | Description |
| --- | --- | --- |
| `mode` | `int` | An Enum.SelectMode value: replace, add or toggle. |

**Returns** `bool` — False if the unit has no card on the rack.

### selectSameType

```
Unit.selectSameType() -> bool
```

Select every unit of this unit's type - what ctrl+double-click does on the native card. REPLACES the selection rather than adding to it, and reaches only the army currently on the rack. Use this rather than a loop of select(add): the engine raises its own multi-select flag for the sweep, which is what stops one click sound per card.

**Returns** `bool` — False if the unit has no card on the rack.

### setBattleProperty

```
Unit.setBattleProperty(property: int, value: bool) -> bool
```

Turn one of guard mode / fire at will / skirmish on or off. They are independent bits, so one call each. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `property` | `int` | An Enum.UnitBattleProperty value. |
| `value` | `bool` | New state. |

**Returns** `bool`

### setParams

```
Unit.setParams(experience: int, armourLevel: int, weaponLevel: int) -> bool
```

Set experience, armour and weapon at once and recompute the combat totals.

| Parameter | Type | Description |
| --- | --- | --- |
| `experience` | `int` |  |
| `armourLevel` | `int` |  |
| `weaponLevel` | `int` |  |

**Returns** `bool`

### setRunning

```
Unit.setRunning(run: bool) -> bool
```

Set the unit to run or walk. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `run` | `bool` |  |

**Returns** `bool`

### showInfoScroll

```
Unit.showInfoScroll() -> bool
```

Open the unit info scroll on this unit. NOT what right-clicking its card does on the campaign map: a bodyguard's card opens its CHARACTER there, so test `general` first and call ui.showCharacter for one. It TOGGLES: called again for the same unit it closes the scroll, and for a different unit it reinitialises the open one. That is what the native card does, so call it once per right-click and not per frame.

**Returns** `bool` — False when there is no battle or campaign UI up.

### siegeEngine

```
Unit.siegeEngine(index: int) -> SiegeEngine?
```

A siege engine this unit carries, 0-based. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. siegeEngineCount-1. |

**Returns** `SiegeEngine?` — null when out of range.

### targetUnit

```
Unit.targetUnit() -> Unit?
```

The unit this one is attacking. Battle only.

**Returns** `Unit?`

### taunt

```
Unit.taunt() -> bool
```

Make the unit taunt. Battle only.

**Returns** `bool`

### turn

```
Unit.turn(angle: float, relative: bool) -> bool
```

Turn to an absolute or relative angle. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `angle` | `float` | degrees. |
| `relative` | `bool` |  |

**Returns** `bool`

### unitFiringAt

```
Unit.unitFiringAt(index: int) -> Unit?
```

A unit shooting at this one. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Unit?`

### useSpecialAbility

```
Unit.useSpecialAbility(heroOnly: bool) -> bool
```

Use the unit's special ability. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `heroOnly` | `bool` | true refuses when it has none. |

**Returns** `bool`

### zoomTo

```
Unit.zoomTo() -> bool
```

Move the battle camera to this unit, as double-clicking its card does. Honours the player's snap-vs-cinematic preference and plays the same sound, so a script hud does not have to know either. Battle only.

**Returns** `bool` — False outside a battle, for a unit that has not entered it, or while the prebattle camera holds the view.
