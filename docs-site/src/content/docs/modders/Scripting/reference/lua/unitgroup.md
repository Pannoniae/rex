---
title: "unitGroup"
description: "A battle unit group."
slug: modders/scripting/reference/lua/unitgroup
titleCaseHeadings: false
---

A battle unit group. Groups are pre-allocated slots on an army, so a reference is (army, slot, the slot's reuse counter) and goes stale when the army dies OR when the slot is handed to a different group. ⚠ A reference held across an `undefine` and a later `defineUnitGroup` therefore reads nil rather than silently naming the new group. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `angle` | `float`<br />read/write | The group's facing, in degrees. Battle only. |
| `automationType` | `int`<br />read/write | The group's ACTIVE automation order: 0 none, 1 defend, 2 attack. Refused as a write, and this one is a real refusal: the active order is the snapshot the running automation task built its objective, target settlement, crossing and hill from, and nothing re-derives it - editing it would leave the objective naming somewhere else. Write `newAutomationType`, which the task adopts at its next evaluation, or call `automateAttack` / `automateDefense`. |
| `defendRadius` | `float`<br />read/write | Radius of the defended area. Refused as a write - `newDefendRadius` is the one to write. |
| `defendXCoord` | `float`<br />read/write | Centre of the area the group is defending. Refused as a write - see `automationType`; `newDefendXCoord` is the one to write. |
| `defendYCoord` | `float`<br />read/write | See `defendXCoord`. `newDefendYCoord` is the one to write. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `label` | `string`<br />read/write | The battle-script label this group was defined under, "" when it has none. It is the battle script's own label table, so a name set here is what `unit_group_from_label` and every `unit_group_*` script command resolve. |
| `newAutomationType` | `int`<br />read/write | The PENDING automation order, promoted to the active one by the automation task: 0 none, 1 defend, 2 attack. Writable, through the same engine calls `automate` / `automateAttack` / `automateDefense` use - automation is switched on first if it is off. Writing 1 keeps whatever centre and radius are already staged (default radius 50); writing 2 needs `newTargetUnit` set first; writing 0 turns automation off. |
| `newDefendRadius` | `float`<br />read/write | Radius of the pending defended area; must be greater than zero. See `newDefendXCoord`. |
| `newDefendXCoord` | `float`<br />read/write | Centre of the pending defended area. ⚠ Writing any of the three defend fields makes the pending order a DEFEND one, whatever it was - which is what asking for a defence coordinate means. See `newAutomationType`. |
| `newDefendYCoord` | `float`<br />read/write | See `newDefendXCoord`. |
| `newTargetUnit` | `unit?`<br />read/write | The unit the pending order will attack. Writing it stages an ATTACK order on that unit. See `newAutomationType`. |
| `targetUnit` | `unit?`<br />read/write | The unit the group is automating an attack on. Refused as a write - `newTargetUnit` is the one to write. |
| `unitNumTotal` | `int`<br />read/write | How many units the group's FORMATION holds. ⚠ Not the sum of the other two - it lags them until the next reshuffle. Refused as a write - see `unitsInFormationNum`. |
| `unitsInFormationNum` | `int`<br />read/write | Units following the group's formation. The write is refused - membership changes one unit at a time through `addUnit` / `removeUnit`, and which of the two lists a member sits in is decided by whether it is still following the formation. |
| `unitsNotInFormationNum` | `int`<br />read/write | Units in the group that have been given their own orders and are no longer following it. Refused as a write - see `unitsInFormationNum`. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xCoord` | `float`<br />read/write | The centre of the group's front rank. |
| `yCoord` | `float`<br />read/write | See `xCoord`. |

## Methods

### addUnit

```
unitGroup:addUnit(unit: unit) -> bool
```

Add a unit to the group and mark it script-controlled.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `unit` | must be in no group already. |

**Returns** `bool`

### attackGroup

```
unitGroup:attackGroup(targetGroup: unitGroup) -> bool
```

Automate an attack on the nearest unit of another group. ⚠ Takes no `run` flag: the engine handler ignores one. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetGroup` | `unitGroup` |  |

**Returns** `bool`

### automate

```
unitGroup:automate(automate: bool) -> bool
```

Turn the group's own AI on or off. Clears the order queue.

| Parameter | Type | Description |
| --- | --- | --- |
| `automate` | `bool` |  |

**Returns** `bool`

### automateAttack

```
unitGroup:automateAttack(targetUnit: unit) -> bool
```

Queue an automated attack on a unit. Automation is switched on first if it is not already - the engine asserts otherwise.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetUnit` | `unit` |  |

**Returns** `bool`

### automateDefense

```
unitGroup:automateDefense(xCoord: float, yCoord: float, radius: float) -> bool
```

Queue an automated defence of an area. Automation is switched on first.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |
| `radius` | `float` | 0 or less uses the engine default of 50. |

**Returns** `bool`

### changeUnitFormation

```
unitGroup:changeUnitFormation(formationType: int) -> bool
```

Change every member unit's own formation, broken-off units included. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `formationType` | `int` |  |

**Returns** `bool`

### getUnitInFormation

```
unitGroup:getUnitInFormation(index: int) -> unit?
```

A unit following the formation, by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `unit?`

### getUnitNotInFormation

```
unitGroup:getUnitNotInFormation(index: int) -> unit?
```

A unit that has broken off, by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `unit?`

### halt

```
unitGroup:halt() -> bool
```

Stop the group. Battle only.

**Returns** `bool`

### moveFormed

```
unitGroup:moveFormed(xCoord: float, yCoord: float, run: bool) -> bool
```

Move the group keeping its formation.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveRelativeFormed

```
unitGroup:moveRelativeFormed(xCoord: float, yCoord: float, run: bool) -> bool
```

Move formed, relative to the group's own facing and front.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveRelativeUnformed

```
unitGroup:moveRelativeUnformed(xCoord: float, yCoord: float, run: bool) -> bool
```

Move unformed, relative to the group's own facing and front.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveToMissileRangeOfGroup

```
unitGroup:moveToMissileRangeOfGroup(targetGroup: unitGroup, run: bool) -> bool
```

The same, against every unit of another group.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetGroup` | `unitGroup` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveToMissileRangeOfUnit

```
unitGroup:moveToMissileRangeOfUnit(targetUnit: unit, run: bool) -> bool
```

Shift the whole group by the smallest step that brings its shortest-ranged member into missile range of a unit. Does nothing if any member is already in range.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetUnit` | `unit` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveUnformed

```
unitGroup:moveUnformed(xCoord: float, yCoord: float, run: bool) -> bool
```

Move the group without keeping the group formation; each unit keeps its own.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### place

```
unitGroup:place(xCoord: float, yCoord: float, angle: int) -> bool
```

Teleport the whole group into position.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |
| `angle` | `int` | degrees. |

**Returns** `bool`

### removeUnit

```
unitGroup:removeUnit(unit: unit) -> bool
```

Remove a unit. The group is disbanded once it is empty.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `unit` |  |

**Returns** `bool`

### turn

```
unitGroup:turn(angle: int, isRelative: bool) -> bool
```

Turn the group to an absolute or relative angle. Battle only.

| Parameter | Type | Description |
| --- | --- | --- |
| `angle` | `int` | degrees. |
| `isRelative` | `bool` |  |

**Returns** `bool`

### undefine

```
unitGroup:undefine() -> bool
```

Disband the group: the label is dropped, every member is released and the slot goes back in the pool. Every reference to this group reads nil afterwards, including one taken before the call.

**Returns** `bool`
