---
title: "rebels"
description: "The rebel factions database - who revolts where, with what, and what it looks like."
slug: modders/scripting/reference/squirrel/rebels
titleCaseHeadings: false
---

The rebel factions database - who revolts where, with what, and what it looks like. Everything here edits the LIVE database: an edit applies immediately and is NOT saved, so a script that changes it re-applies from its own state on load.
Writes run functional checks only: they refuse what would corrupt the engine (an unknown unit type, a count past the array, a duplicate name) and allow everything a player merely could not do.

## Functions

### addCharacterModel

```
rebels.addCharacterModel(style: RebelFactionStyle, modelName: string) -> bool
```

Add a strategy-map model this faction's generals may use. Every rebel general of this faction already on the map is re-stamped immediately; which model a given general gets is a hash of his own id, so it is stable for his lifetime.

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `RebelFactionStyle` |  |
| `modelName` | `string` |  |

**Returns** `bool` — False for an empty name.

### at

```
rebels.at(index: int) -> RebelFaction?
```

A rebel faction by record index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `RebelFaction?`

### bannerColour

```
rebels.bannerColour(style: RebelFactionStyle) -> int
```

The banner colour override packed as 0xRRGGBB, or -1 when the faction has none and its stacks fly the slave faction's colour.

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `RebelFactionStyle` |  |

**Returns** `int`

### bannerEnabled

```
rebels.bannerEnabled(style: RebelFactionStyle) -> bool
```

Whether the banner colour override is in use.

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `RebelFactionStyle` |  |

**Returns** `bool`

### bannerSymbol

```
rebels.bannerSymbol(style: RebelFactionStyle) -> string
```

The banner symbol name last set, or empty.

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `RebelFactionStyle` |  |

**Returns** `string`

### byName

```
rebels.byName(name: string) -> RebelFaction?
```

A rebel faction by its internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |

**Returns** `RebelFaction?`

### category

```
rebels.category(faction: RebelFaction) -> int
```

The rebel category: 0 brigands, 1 pirates, 2 peasant revolts, 3 gladiator revolt.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `RebelFaction` |  |

**Returns** `int`

### categoryUnitAt

```
rebels.categoryUnitAt(category: RebelUnitCategory, index: int) -> RebelUnit?
```

One unit row of a bucket.

| Parameter | Type | Description |
| --- | --- | --- |
| `category` | `RebelUnitCategory` |  |
| `index` | `int` |  |

**Returns** `RebelUnit?`

### categoryUnitCount

```
rebels.categoryUnitCount(category: RebelUnitCategory) -> int
```

How many unit rows a bucket holds.

| Parameter | Type | Description |
| --- | --- | --- |
| `category` | `RebelUnitCategory` |  |

**Returns** `int`

### chance

```
rebels.chance(faction: RebelFaction) -> int
```

The weight in the per-region rebel-type roll.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `RebelFaction` |  |

**Returns** `int`

### characterModelAt

```
rebels.characterModelAt(style: RebelFactionStyle, index: int) -> string
```

One character model by position.

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `RebelFactionStyle` |  |
| `index` | `int` |  |

**Returns** `string`

### characterModelCount

```
rebels.characterModelCount(style: RebelFactionStyle) -> int
```

How many character models this faction has been given.

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `RebelFactionStyle` |  |

**Returns** `int`

### clearCharacterModels

```
rebels.clearCharacterModels(style: RebelFactionStyle) -> bool
```

Drop every character model. `addCharacterModel` appends, so a setup that runs twice would otherwise list each model twice.

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `RebelFactionStyle` |  |

**Returns** `bool`

### count

```
rebels.count() -> int
```

How many rebel factions the database holds.

**Returns** `int`

### displayName

```
rebels.displayName(faction: RebelFaction) -> string
```

The localised name the player sees on a stack of these rebels. Read-only - it comes from the rebel_faction_descr string table.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `RebelFaction` |  |

**Returns** `string`

### index

```
rebels.index(faction: RebelFaction) -> int
```

The record index. Read-only: saves store it and read it back as an array subscript.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `RebelFaction` |  |

**Returns** `int`

### name

```
rebels.name(faction: RebelFaction) -> string
```

The internal name from descr_rebel_factions.txt.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `RebelFaction` |  |

**Returns** `string`

### setBannerColour

```
rebels.setBannerColour(style: RebelFactionStyle, red: int, green: int, blue: int) -> bool
```

Set the banner colour and switch the override on. Shows on the next frame - the standard reads it at draw time. An army that sets its own banner colour still wins over this.

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `RebelFactionStyle` |  |
| `red` | `int` | 0-255. |
| `green` | `int` | 0-255. |
| `blue` | `int` | 0-255. |

**Returns** `bool` — False when a channel is out of range.

### setBannerEnabled

```
rebels.setBannerEnabled(style: RebelFactionStyle, enabled: bool) -> bool
```

Switch the banner colour override on or off without changing the channels.

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `RebelFactionStyle` |  |
| `enabled` | `bool` |  |

**Returns** `bool`

### setBannerSymbol

```
rebels.setBannerSymbol(style: RebelFactionStyle, bannerName: string) -> bool
```

Name the symbol shown on this faction's standards. ⚠ Stored and readable, but the symbol does not change yet: a rebel stack still flies its culture's rebel standard.

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `RebelFactionStyle` |  |
| `bannerName` | `string` |  |

**Returns** `bool`

### setCategory

```
rebels.setCategory(faction: RebelFaction, category: int) -> bool
```

Set the rebel category.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `RebelFaction` |  |
| `category` | `int` | 0-3. |

**Returns** `bool` — False when out of range.

### setCategoryUnitCount

```
rebels.setCategoryUnitCount(category: RebelUnitCategory, count: int) -> bool
```

Set how many rows of a bucket are live. Clamped to the engine's 20-slot array, because every consumer subscripts it with this; recomputes the record's total.

| Parameter | Type | Description |
| --- | --- | --- |
| `category` | `RebelUnitCategory` |  |
| `count` | `int` | 0-20. |

**Returns** `bool`

### setChance

```
rebels.setChance(faction: RebelFaction, chance: int) -> bool
```

Set the spawn weight. Negative values are refused - they corrupt the running total the roll divides by.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `RebelFaction` |  |
| `chance` | `int` | 0 or more. |

**Returns** `bool`

### setName

```
rebels.setName(faction: RebelFaction, name: string) -> bool
```

Rename the record. Re-keys every map region that named the old spelling - regions point at their rebel faction by name. Refused for an empty or duplicate name.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `RebelFaction` |  |
| `name` | `string` |  |

**Returns** `bool` — False when the name is empty or already taken.

### setUnitArmour

```
rebels.setUnitArmour(unit: RebelUnit, level: int) -> bool
```

Set the armour upgrade level.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |
| `level` | `int` |  |

**Returns** `bool`

### setUnitCategory

```
rebels.setUnitCategory(unit: RebelUnit, category: int) -> bool
```

Set the row's tag. Does not move the row between buckets - the bucket is half of the row's address.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |
| `category` | `int` |  |

**Returns** `bool`

### setUnitExperience

```
rebels.setUnitExperience(unit: RebelUnit, experience: int) -> bool
```

Set the starting experience.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |
| `experience` | `int` |  |

**Returns** `bool`

### setUnitName

```
rebels.setUnitName(unit: RebelUnit, name: string) -> bool
```

Point the row at a different unit type. Refused for a name the unit database does not have: the revolt path indexes the lookup result without checking it.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |
| `name` | `string` |  |

**Returns** `bool`

### setUnitSoldierCount

```
rebels.setUnitSoldierCount(unit: RebelUnit, count: int) -> bool
```

Set the men count. -1 restores the unit type's own size.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |
| `count` | `int` | -1, or 0-500. |

**Returns** `bool`

### setUnitWeapon

```
rebels.setUnitWeapon(unit: RebelUnit, level: int) -> bool
```

Set the weapon upgrade level.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |
| `level` | `int` |  |

**Returns** `bool`

### styleByName

```
rebels.styleByName(name: string) -> RebelFactionStyle?
```

The look attached to the rebel faction with this name. The house spelling of `M2TWEOP.getRebelFaction`.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` |  |

**Returns** `RebelFactionStyle?`

### styleOf

```
rebels.styleOf(faction: RebelFaction) -> RebelFactionStyle?
```

The look attached to a rebel faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `RebelFaction` |  |

**Returns** `RebelFactionStyle?`

### styleRecord

```
rebels.styleRecord(style: RebelFactionStyle) -> RebelFaction?
```

The record a look belongs to.

| Parameter | Type | Description |
| --- | --- | --- |
| `style` | `RebelFactionStyle` |  |

**Returns** `RebelFaction?`

### totalUnitCount

```
rebels.totalUnitCount(faction: RebelFaction) -> int
```

How many unit types this faction declares across all six buckets. Derived and read-only; it is recomputed whenever a bucket changes.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `RebelFaction` |  |

**Returns** `int`

### unitArmour

```
rebels.unitArmour(unit: RebelUnit) -> int
```

The armour upgrade level the raised unit starts with.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |

**Returns** `int`

### unitCategory

```
rebels.unitCategory(unit: RebelUnit) -> int
```

The row's UNIT_CATEGORY tag.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |

**Returns** `int`

### unitCategoryAt

```
rebels.unitCategoryAt(faction: RebelFaction, category: int) -> RebelUnitCategory?
```

One of the six unit-category buckets.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `RebelFaction` |  |
| `category` | `int` | 0-5. |

**Returns** `RebelUnitCategory?`

### unitExperience

```
rebels.unitExperience(unit: RebelUnit) -> int
```

The experience the raised unit starts with, from the `exp` token in descr_rebel_factions.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |

**Returns** `int`

### unitName

```
rebels.unitName(unit: RebelUnit) -> string
```

The unit type this row raises.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |

**Returns** `string`

### unitSoldierCount

```
rebels.unitSoldierCount(unit: RebelUnit) -> int
```

How many men the row raises, or -1 for the unit type's own size.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |

**Returns** `int`

### unitWeapon

```
rebels.unitWeapon(unit: RebelUnit) -> int
```

The weapon upgrade level the raised unit starts with.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `RebelUnit` |  |

**Returns** `int`
