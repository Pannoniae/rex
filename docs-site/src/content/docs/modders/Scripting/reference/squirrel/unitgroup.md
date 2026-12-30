---
title: "UnitGroup"
description: "A battle unit group."
slug: modders/scripting/reference/squirrel/unitgroup
titleCaseHeadings: false
---

A battle unit group. Groups are pre-allocated slots on an army, so a reference is (army, slot, the slot's reuse counter): it goes stale when the army dies and also when the slot is handed to a different group, so a reference held across a disband reads null rather than naming the new group. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `angle` | `float`<br />read/write | The group's facing, degrees. |
| `automationType` | `int`<br />read-only | The ACTIVE automation order: 0 none, 1 defend, 2 attack. Read-only for a real reason: it is the snapshot the running automation task built its objective, target settlement, crossing and hill from, and nothing re-derives it - editing it would leave the objective naming somewhere else. Write pendingAutomationType, which the task adopts at its next evaluation. |
| `defendRadius` | `float`<br />read-only | Radius of the defended area. Read-only - pendingDefendRadius is the one to write. |
| `defendX` | `float`<br />read-only | Centre of the defended area. Read-only - pendingDefendX is the one to write. |
| `defendY` | `float`<br />read-only | See defendX. |
| `formationIndex` | `int`<br />read-only | Which group formation this group is in, as the index the eight formation buttons use - the read half of that row. |
| `formationUnitCount` | `int`<br />read-only | Units the group's FORMATION holds. Lags the other two until the next reshuffle. Read-only, as formedCount. |
| `formedCount` | `int`<br />read-only | Units following the group's formation. Read-only: membership changes one unit at a time through addUnit / removeUnit, and which list a member sits in depends on whether it is still following the formation. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `independantCount` | `int`<br />read-only | Units that have been given their own orders and broken off. Read-only, as formedCount. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isAutomated` | `bool`<br />read-only | Whether the battle AI is driving this group - the read half of the AI-link button. This is the MODEL's answer; the native button reads a UI mirror that records the order sent rather than whether it took. |
| `label` | `string`<br />read/write | The battle-script label this group was defined under, "" for none. It is the DSL's own label table, so a name set here is what the `unit_group_*` script commands resolve. |
| `pendingAutomationType` | `int`<br />read/write | The pending automation order, promoted by the automation task: 0 none, 1 defend, 2 attack. Writable, through the same engine calls automate / automateAttack / automateDefend use - automation is switched on first if it is off. Writing 1 keeps whatever centre and radius are already staged; writing 2 needs pendingTargetUnit set first; writing 0 turns automation off. |
| `pendingDefendRadius` | `float`<br />read/write | Radius of the pending defended area; must be greater than zero. See pendingDefendX. |
| `pendingDefendX` | `float`<br />read/write | Centre of the pending defended area. ⚠ Writing any of the three defend fields makes the pending order a DEFEND one, whatever it was. |
| `pendingDefendY` | `float`<br />read/write | See pendingDefendX. |
| `pendingTargetUnit` | `Unit?`<br />read/write | The unit the pending order will attack. Writing it stages an ATTACK order on that unit. |
| `targetUnit` | `Unit?`<br />read-only | The unit the group is automating an attack on. Read-only - pendingTargetUnit is the one to write. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `x` | `float`<br />read/write | The centre of the group's front rank. |
| `y` | `float`<br />read/write | See x. |

## Methods

### addUnit

```
UnitGroup.addUnit(unit: Unit) -> bool
```

Add a unit and mark it script-controlled.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `Unit` | must be in no group already. |

**Returns** `bool`

### attackGroup

```
UnitGroup.attackGroup(target: UnitGroup) -> bool
```

Automate an attack on the nearest unit of another group.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `UnitGroup` |  |

**Returns** `bool`

### automate

```
UnitGroup.automate(enable: bool) -> bool
```

Turn the group's own AI on or off. Clears the order queue.

| Parameter | Type | Description |
| --- | --- | --- |
| `enable` | `bool` |  |

**Returns** `bool`

### automateAttack

```
UnitGroup.automateAttack(target: Unit) -> bool
```

Queue an automated attack. Automation is switched on first if it is not already - the engine asserts otherwise.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Unit` |  |

**Returns** `bool`

### automateDefend

```
UnitGroup.automateDefend(x: float, y: float, radius: float) -> bool
```

Queue an automated defence of an area.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |
| `radius` | `float` | 0 or less uses the engine default of 50. |

**Returns** `bool`

### changeUnitFormation

```
UnitGroup.changeUnitFormation(formationType: int) -> bool
```

Change every member unit's own formation, broken-off units included.

| Parameter | Type | Description |
| --- | --- | --- |
| `formationType` | `int` |  |

**Returns** `bool`

### disband

```
UnitGroup.disband() -> bool
```

Disband the group: the label is dropped, every member is released and the slot goes back in the pool. Every reference to it reads null afterwards.

**Returns** `bool`

### formed

```
UnitGroup.formed(index: int) -> Unit?
```

A unit following the formation.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Unit?`

### halt

```
UnitGroup.halt() -> bool
```

Stop the group.

**Returns** `bool`

### independant

```
UnitGroup.independant(index: int) -> Unit?
```

A unit that has broken off.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Unit?`

### isValid

```
UnitGroup.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### moveFormed

```
UnitGroup.moveFormed(x: float, y: float, run: bool) -> bool
```

Move keeping the group formation.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveRelativeFormed

```
UnitGroup.moveRelativeFormed(x: float, y: float, run: bool) -> bool
```

Move formed, relative to the group's own facing.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveRelativeUnformed

```
UnitGroup.moveRelativeUnformed(x: float, y: float, run: bool) -> bool
```

Move unformed, relative to the group's own facing.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveToMissileRangeOfGroup

```
UnitGroup.moveToMissileRangeOfGroup(target: UnitGroup, run: bool) -> bool
```

The same, against every unit of another group.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `UnitGroup` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveToMissileRangeOfUnit

```
UnitGroup.moveToMissileRangeOfUnit(target: Unit, run: bool) -> bool
```

Shift the group by the smallest step that brings its shortest-ranged member into missile range of a unit. Does nothing if any member is already in range.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Unit` |  |
| `run` | `bool` |  |

**Returns** `bool`

### moveUnformed

```
UnitGroup.moveUnformed(x: float, y: float, run: bool) -> bool
```

Move without the group formation; each unit keeps its own.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |
| `run` | `bool` |  |

**Returns** `bool`

### placeAt

```
UnitGroup.placeAt(x: float, y: float, angle: float) -> bool
```

Teleport the whole group into position.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |
| `angle` | `float` | degrees. |

**Returns** `bool`

### removeUnit

```
UnitGroup.removeUnit(unit: Unit) -> bool
```

Remove a unit. The group disbands once it is empty.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `Unit` |  |

**Returns** `bool`

### turn

```
UnitGroup.turn(angle: float, relative: bool) -> bool
```

Turn the group.

| Parameter | Type | Description |
| --- | --- | --- |
| `angle` | `float` | degrees. |
| `relative` | `bool` |  |

**Returns** `bool`
