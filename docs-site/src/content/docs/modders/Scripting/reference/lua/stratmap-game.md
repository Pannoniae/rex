---
title: "stratmap.game"
description: "The legacy campaign table."
slug: modders/scripting/reference/lua/stratmap-game
titleCaseHeadings: false
---

The legacy campaign table. Every row is an alias for something on `M2TWEOP` or on `factionStruct`; kept for compatibility with scripts written against older versions, which call these names and nothing else.

## Functions

### callConsole

```
stratmap.game.callConsole(command: string, args: string?) -> string
```

The same function as M2TWEOP.callConsole, including its "error"-on-success return.

| Parameter | Type | Description |
| --- | --- | --- |
| `command` | `string` | Verb name. |
| `args` | `string?` | The rest of the line. |

**Returns** `string` — The console's message, or "error".

### createArmy

```
stratmap.game.createArmy(character: character) -> armyStruct?
```

Create an empty army around a character. A general who already commands one gets that stack back - creating a second would strand the first, because the character holds exactly one army pointer. A general garrisoned in a settlement or fort, or riding in another general's army, gets THAT stack: his bodyguard lives there, and a second army on the tile would leave it behind.

| Parameter | Type | Description |
| --- | --- | --- |
| `character` | `character` | The leader. |

**Returns** `armyStruct?` — The army, or nil for a stale character.

### createArmyInSettlement

```
stratmap.game.createArmyInSettlement(settlement: settlementStruct) -> armyStruct?
```

Create an empty garrison army in a settlement. The same accessor `settlementStruct:createArmyInSettlement` calls.

| Parameter | Type | Description |
| --- | --- | --- |
| `settlement` | `settlementStruct` | The settlement. |

**Returns** `armyStruct?` — The garrison, or nil.

### createCharacterByString

```
stratmap.game.createCharacterByString(type: string, faction: factionStruct, age: int, name: string, name2: string, subFaction: int, portrait: string, x: int, y: int) -> character?
```

Create a character on the campaign map. ⚠ The faction is the SECOND argument on this legacy entry point; `factionStruct:createCharacter` takes the same arguments in the natural order.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` | Character type. |
| `faction` | `factionStruct` | Owner. |
| `age` | `int` | Age in years. |
| `name` | `string` | First name. |
| `name2` | `string` | Last name. |
| `subFaction` | `int` | Sub-faction index. |
| `portrait` | `string` | Portrait folder. |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `character?` — The character, or nil.

### getFaction

```
stratmap.game.getFaction(index: int) -> factionStruct?
```

A faction by its index in the campaign's faction list.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0-based index. |

**Returns** `factionStruct?` — The faction, or nil.

### getFactionsCount

```
stratmap.game.getFactionsCount() -> int
```

How many factions are in the running campaign.

**Returns** `int` — Faction count.

### getGuild

```
stratmap.game.getGuild(index: int) -> guild?
```

**Deprecated.** EDB.getGuild

Historical home of `EDB.getGuild` (M2TWEOP 2.1.beta.35 - 3.3.1; moved in the 2024-06 restructure, a69bd2d4). The same lookup.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0-based guild index. |

**Returns** `guild?` — The guild, or nil when the index is out of range.

### getScriptCounter

```
stratmap.game.getScriptCounter(counterName: string) -> bool, int
```

An event counter, as TWO values. `M2TWEOP.getScriptCounter` returns a bare int for the same idea while this one returns (exists, value); both are kept for compatibility with scripts written against older versions.

| Parameter | Type | Description |
| --- | --- | --- |
| `counterName` | `string` | Counter name. |

**Returns** `bool` — Whether the counter exists.

**Returns** `int` — Its value, or 0.

### historicEvent

```
stratmap.game.historicEvent(name: string, title: string, description: string) -> bool
```

Show a historic-event message. ⚠ The first argument is the event PICTURE, not a historic_events.txt key - the title and body are the two strings after it.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Event picture name. |
| `title` | `string` | Message title. |
| `description` | `string` | Message body. |

**Returns** `bool` — True when the message was raised.

### scriptCommand

```
stratmap.game.scriptCommand(command: string, args: string?) -> bool
```

The same function as M2TWEOP.scriptCommand.

| Parameter | Type | Description |
| --- | --- | --- |
| `command` | `string` | The bare token. |
| `args` | `string?` | The rest of the line. |

**Returns** `bool` — True when the command parsed and ran.

### setScriptCounter

```
stratmap.game.setScriptCounter(counterName: string, value: int) -> bool
```

The same function as M2TWEOP.setScriptCounter.

| Parameter | Type | Description |
| --- | --- | --- |
| `counterName` | `string` | Counter name. |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### spawnArmy

```
stratmap.game.spawnArmy(faction: factionStruct, name: string, name2: string, characterType: int, label: string, portrait: string, x: int, y: int, age: int, family: bool, subFaction: int, unitIndex: int, experience: int, weaponUpgrade: int, armourUpgrade: int, soldiers: int?) -> armyStruct?
```

Spawn a led army. The same operation as `factionStruct:spawnArmy`. The trailing soldier count is optional; omitted means the unit's default size.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `factionStruct` | Owner. |
| `name` | `string` | First name. |
| `name2` | `string` | Last name. |
| `characterType` | `int` | Character type. |
| `label` | `string` | Script label. |
| `portrait` | `string` | Portrait folder. |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |
| `age` | `int` | Age in years. |
| `family` | `bool` | Family member. With no free child slot in the family tree he is spawned as an ordinary non-family general instead, as `spawn_army` does, and a warning is logged. |
| `subFaction` | `int` | Sub-faction index. |
| `unitIndex` | `int` | Bodyguard EDU index. |
| `experience` | `int` | Experience. |
| `weaponUpgrade` | `int` | Weapon upgrade level. |
| `armourUpgrade` | `int` | Armour upgrade level. |
| `soldiers` | `int?` | Soldier count; omit for the default. |

**Returns** `armyStruct?` — The army, or nil.
