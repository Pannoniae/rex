---
title: "battle.selection"
description: "The units currently selected, and the orders the hud buttons give them."
slug: modders/scripting/reference/squirrel/battle-selection
titleCaseHeadings: false
---

The units currently selected, and the orders the hud buttons give them. Each order acts on the whole selection, is group-aware, and plays the leader voice once - the per-unit twins on `unit` act on one unit and are silent. Battle only.

## Functions

### attack

```
battle.selection.attack(target: Unit, secondary: bool) -> bool
```

Attack a unit with the selection.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Unit` | The unit to attack. |
| `secondary` | `bool` | Use the secondary attack where the unit has one - what ALT does on a native click. |

**Returns** `bool` — False outside a battle, or for a target that no longer resolves.

### canReach

```
battle.selection.canReach(x: float, y: float, z: float, platform: int) -> bool
```

Whether any selected unit could actually get to this point - the gate the native radar puts in front of a right-click, so an order into a wall is never issued.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` | World x. |
| `y` | `float` | World y (height), from groundHeightAt. |
| `z` | `float` | World z. |
| `platform` | `int` | From platformAt; -1 for open ground. |

**Returns** `bool` — False outside a battle, or when nobody can reach it.

### clear

```
battle.selection.clear() -> bool
```

Deselect everything.

**Returns** `bool` — False outside a battle.

### group

```
battle.selection.group() -> bool
```

Ctrl+G: make a control group of the selection, or break the group it is already in.

**Returns** `bool` — False outside a battle.

### halt

```
battle.selection.halt() -> bool
```

Halt: stop what the selection is doing and cancel its orders.

**Returns** `bool` — False outside a battle.

### move

```
battle.selection.move(x: float, y: float, z: float, run: bool, platform: int) -> bool
```

Move the selection to a world point. Takes all three coordinates because that is what the order wants and battle.cursorTarget already hands you them. `run` is explicit: the engine's own click path derives it from the run preference crossed with the live CTRL key, which a script click cannot supply.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` | World x. |
| `y` | `float` | World y (height). |
| `z` | `float` | World z. |
| `run` | `bool` | True to run there. |
| `platform` | `int` | Wall or tower under the point, -1 for open ground - cursorTarget reports it. |

**Returns** `bool` — False outside a battle.

### selectAll

```
battle.selection.selectAll() -> bool
```

Select every unit in the army, playing the group-select voice once the way the native double-click does; selecting card by card would play it per unit. To toggle, test ui.cardManager().selectedUnitCount against unitCardCount - the native gesture compares against the card group's CHILDREN, which counts control-group tabs, so it never reaches its own deselect arm once anything is grouped.

**Returns** `bool` — False outside a battle, or before deployment and after the end phase.

### setCloseFormation

```
battle.selection.setCloseFormation(close: bool) -> bool
```

Tighten or loosen the selection's formation.

| Parameter | Type | Description |
| --- | --- | --- |
| `close` | `bool` | True for close order. |

**Returns** `bool` — False outside a battle.

### setGroupAi

```
battle.selection.setGroupAi(on: bool) -> bool
```

Hand the selection's control groups to the battle AI, or take them back.

| Parameter | Type | Description |
| --- | --- | --- |
| `on` | `bool` | New state. |

**Returns** `bool` — False outside a battle.

### setGroupFormation

```
battle.selection.setGroupFormation(index: int) -> bool
```

Put the selected control groups into one of the group formations, by index - what the eight formation buttons do.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Formation index from the group-formations database. |

**Returns** `bool` — False outside a battle.

### setMeleeState

```
battle.selection.setMeleeState(state: int, on: bool) -> bool
```

Turn one melee flag on or off. They are independent bits and set one at a time: guard mode, fire at will and skirmish are three separate calls.

| Parameter | Type | Description |
| --- | --- | --- |
| `state` | `int` | An Enum.UnitBattleProperty value: guardMode, fireAtWill or skirmish. |
| `on` | `bool` | New state. |

**Returns** `bool` — False outside a battle, or for a value that is not one of the three.

### setRunning

```
battle.selection.setRunning(fast: bool) -> bool
```

Set the selection to run or walk.

| Parameter | Type | Description |
| --- | --- | --- |
| `fast` | `bool` | True to run. |

**Returns** `bool` — False outside a battle.

### useSpecialAbility

```
battle.selection.useSpecialAbility(on: bool) -> bool
```

Turn the selection's special ability on or off - whichever ability it has; ask unit.specialAbility which one that is.

| Parameter | Type | Description |
| --- | --- | --- |
| `on` | `bool` | New state. |

**Returns** `bool` — False outside a battle.

### withdraw

```
battle.selection.withdraw() -> bool
```

Withdraw the selection from the battle. Refused in multiplayer by the engine.

**Returns** `bool` — False outside a battle.
