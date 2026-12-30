---
title: "battleSide"
description: "One side of the battle - what the engine calls an alliance."
slug: modders/scripting/reference/lua/battleside
titleCaseHeadings: false
---

One side of the battle - what the engine calls an alliance. Addressed by its index, 0 .. sidesNum-1. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `activeArmyStrength` | `int`<br />read/write | Strength of the armies actually on the field. Writable. |
| `alliance` | `int`<br />read/write | This side's own index. It IS the slot; renumbering it would not move the side. Not writable: the index IS the slot - every unit and objective carries it and script references resolve through it, so renumbering the field would not move the alliance. |
| `armies` | `battleSideArmy[]`<br />read-only | Every army slot on this side, ONE-BASED - `armies[1]` is the first. |
| `armiesNum` | `int`<br />read/write | The same value as `battleArmyNum`; see the note there. Not writable: it is the length of the alliance's army list, and an entry is an ARMY with its deployment areas and reinforcement style. |
| `battleAIPlan` | `battleAI?`<br />read/write | This side's battle AI, or nil when it has none (a purely human side before the AI is created). |
| `battleArmyNum` | `int`<br />read/write | How many armies this side has. ⚠ This name and `armiesNum` have historically been crossed; both count the same armies. Kept for compatibility with scripts written against older versions. |
| `battleOdds` | `float`<br />read/write | This side's relative strength, 0 when everybody is dead or routing and 1 when it is the only side left. Writable. |
| `battleSuccess` | `int`<br />read/write | 0 close, 1 average, 2 clear, 3 crushing. Writable. |
| `canDeploy` | `bool`<br />read/write | Whether this side gets a deployment phase. Fixed at setup. Writable: nothing recomputes it, and the deployment phase reads it live. |
| `canWithdraw` | `bool`<br />read/write | Whether this side may withdraw. Recomputed per army from the campaign situation - the writable flag is `battleSideArmy.canWithdraw`. Writable: this is the ALLIANCE flag, taken as an AND over its armies when they were added. The per-army flag is `battleSideArmy.canWithdraw` and does not follow. |
| `factionCount` | `int`<br />read/write | How many factions are on this side. At most 8. Not writable: it is the length of the faction list, and factions are registered when their first army joins. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isCanDeploy` | `bool`<br />read/write | The same value as `canDeploy` - both names address the same member. Kept for compatibility with scripts written against older versions. |
| `isDefender` | `bool`<br />read/write | Whether this side is defending. A hint to the AI and the advisor; writable. |
| `reinforceArmyCount` | `int`<br />read/write | How many reinforcement armies are still waiting to arrive. Not writable: it is the length of the pending-reinforcement list, and an entry carries the army it reinforces and the time it arrives. |
| `soldierCountStart` | `int`<br />read/write | How many soldiers this side started with. Writable: accumulated at setup and not recomputed; the results screen divides by it. |
| `totalStrenght` | `int`<br />read/write | Historical (typo) spelling of `totalStrength` - the same number. Kept for compatibility with scripts written against older versions. |
| `totalStrength` | `int`<br />read/write | Strength including reinforcements not yet on the field. Writable. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `winConditions` | `int[]`<br />read-only | This side's victory conditions as codes, ONE-BASED, at most four. Pass a code to `getWinConditionString` for its name. 0 destroy or rout enemy, 1 balance of strength, 2 destroy enemy strength, 3 capture location, 4 destroy character, 5 capture major settlement, 6 capture army settlement. |
| `wonBattle` | `int`<br />read/write | 0 lose, 1 draw, 2 win, and -1 while the battle is undecided. Writable. |

## Methods

### getBattleArmy

```
battleSide:getBattleArmy(index: int) -> battleArmy?
```

An army's battle statistics record by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. battleArmyNum-1. |

**Returns** `battleArmy?` — nil when the index is out of range.

### getFaction

```
battleSide:getFaction(index: int) -> factionStruct?
```

A faction on this side by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. factionCount-1. |

**Returns** `factionStruct?` — nil when the index is out of range.

### getReinforcementArmy

```
battleSide:getReinforcementArmy(index: int) -> armyStruct?
```

A reinforcement army still waiting to arrive, by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. reinforceArmyCount-1. |

**Returns** `armyStruct?` — nil when the index is out of range.

### getWinConditionString

```
battleSide:getWinConditionString(condition: int) -> string
```

The name of a victory-condition code. Dot call - it takes the code, not the side.

| Parameter | Type | Description |
| --- | --- | --- |
| `condition` | `int` | a code from `winConditions`. |

**Returns** `string` — destroy_or_rout_enemy, balance_of_strength_percent, destroy_enemy_strength_percent, capture_location, destroy_character, capture_major_settlement, capture_army_settlement, or unknown_condition.

### hasFaction

```
battleSide:hasFaction(factionID: int) -> bool
```

Whether a faction is on this side. Walks the faction list, so it stays correct past faction 31 and at any faction count.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`
