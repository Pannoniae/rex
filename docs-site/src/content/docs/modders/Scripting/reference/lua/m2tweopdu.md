---
title: "M2TWEOPDU"
description: "The unit-type registry: look records up, and create new ones."
slug: modders/scripting/reference/lua/m2tweopdu
titleCaseHeadings: false
---

The unit-type registry: look records up, and create new ones.

A type created here is a REAL export_descr_unit record appended to the database, not a side entry - export_descr_buildings, descr_strat and the recruitment pools see it with no translation. It keeps the index you give it as its script-facing identity (`eduEntry.index`), which is the number scripts compare against.

It is however owned by NOBODY until you say otherwise, whatever the base record or the file said. Under EOP a script type sits in a side list that no roster can reach, so its ownership never meant anything; here the table is real and an inherited mask would put the type in custom battle and in every owning faction's recruitment. Call `setOwnership` when you want one recruitable.

Create types from `onEduParsed`. That hook fires after the last record is read from export_descr_unit and before anything derived from the table has run, so a new type is finalized by exactly the code that finalizes a file one, and the buildings database - parsed afterwards - resolves recruitment lines against it. Creating one later works, but nothing recruits it until a script adds it somewhere.

## Functions

### addEopEduEntryFromEDUID

```
M2TWEOPDU.addEopEduEntryFromEDUID(baseEntryIndex: int, eopEntryIndex: int) -> eduEntry?
```

Clone an existing unit type under a new name.

The clone is named "&lt;base type name>_&lt;eopEntryIndex>" - the base's own name is taken, and two records answering to one name would leave the loser reachable by index from saves and pools. Everything else is copied except ownership, which starts empty - see the namespace note.

| Parameter | Type | Description |
| --- | --- | --- |
| `baseEntryIndex` | `int` | The type to copy. A script index or a record index. |
| `eopEntryIndex` | `int` | The new type's script-facing identity. Start at 1000 or above. |

**Returns** `eduEntry?` — Nil when the base does not exist or the index is taken.

### addEopEduEntryFromFile

```
M2TWEOPDU.addEopEduEntryFromFile(filepath: string, eopEntryIndex: int) -> eduEntry?
```

Create a unit type from a text file holding ONE export_descr_unit record.

The file is fed to the same populator the main file uses, so the syntax is exactly export_descr_unit's, one `type ...` block, no comments. The new record keeps the name the file gives it, and is also reachable as "&lt;name>_&lt;eopIndex>".

An `ownership` line in the file is READ BUT NOT APPLIED here - see the namespace note. Squirrel's `units.createFromFile` honours it; this row cannot, because a mod written against EOP has no idea it would be publishing the type.

The path is resolved through the normal read path, so a mod-relative path works.

| Parameter | Type | Description |
| --- | --- | --- |
| `filepath` | `string` | Path to the one-record file. |
| `eopEntryIndex` | `int` | The identity the new type reports as `eduEntry.index`. Start at 1000 or above, so it cannot collide with a record index. |

**Returns** `eduEntry?` — Nil when the file will not parse, the name is taken, or the index is.

### findGeneralUnit

```
M2TWEOPDU.findGeneralUnit(factionID: int) -> eduEntry?
```

The faction's standard bodyguard type: the first type it owns that is flagged general_unit.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `eduEntry?`

### findGeneralUpgradeUnit

```
M2TWEOPDU.findGeneralUpgradeUnit(factionID: int) -> eduEntry?
```

The faction's upgraded bodyguard type - the one used after the reforms.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `eduEntry?`

### getArmourUpgradeLevel

```
M2TWEOPDU.getArmourUpgradeLevel(index: int, levelidx: int) -> int
```

**Deprecated.** eduEntry:getArmourLevel

Historical: the armour value at which a tier takes over.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `levelidx` | `int` |  |

**Returns** `int`

### getArmourUpgradeLevelsNum

```
M2TWEOPDU.getArmourUpgradeLevelsNum(index: int) -> int
```

**Deprecated.** eduEntry:getArmourLevelNum

Historical: how many entries the armour_ug_levels line has.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `int`

### getArmourUpgradeModel

```
M2TWEOPDU.getArmourUpgradeModel(index: int, levelidx: int) -> string
```

**Deprecated.** eduEntry:getArmourModel

Historical: the battle model a tier uses.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `levelidx` | `int` |  |

**Returns** `string`

### getArmourUpgradeModelsNum

```
M2TWEOPDU.getArmourUpgradeModelsNum(index: int) -> int
```

**Deprecated.** eduEntry:getArmourModelNum

Historical: how many armour tiers the model grid has.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `int`

### getDataEopDu

```
M2TWEOPDU.getDataEopDu(eopEnryIndex: int) -> eduEntry?
```

**Deprecated.** M2TWEOPDU.getEopEduEntryByID

Historical alias of getEopEduEntryByID, kept for compatibility with scripts written against older versions. Returns the entry itself.

| Parameter | Type | Description |
| --- | --- | --- |
| `eopEnryIndex` | `int` |  |

**Returns** `eduEntry?`

### getEduEntry

```
M2TWEOPDU.getEduEntry(EntryIndex: int) -> eduEntry?
```

Look up a unit type by index: a script-created type's index first, then an export_descr_unit record index. Script-created types are conventionally numbered well above the record indices so the two cannot be confused.

| Parameter | Type | Description |
| --- | --- | --- |
| `EntryIndex` | `int` |  |

**Returns** `eduEntry?`

### getEduEntryByType

```
M2TWEOPDU.getEduEntryByType(type: string) -> eduEntry?
```

Look up a unit type by its export_descr_unit name. Also accepts the "&lt;name>_&lt;eopIndex>" alias a script-created type carries.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` |  |

**Returns** `eduEntry?`

### getEduEntryNum

```
M2TWEOPDU.getEduEntryNum() -> int
```

How many unit types came from export_descr_unit. Script-created types are counted by getEopEntryNum instead, so the two still add up to the whole table.

**Returns** `int`

### getEduIndexByType

```
M2TWEOPDU.getEduIndexByType(type: string) -> int
```

The index of a unit type by name - the same number `eduEntry.index` reports, so it is the script identity for a script-created type and the record index otherwise. -1 when the name is unknown.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `string` |  |

**Returns** `int`

### getEntryAttackAttribute

```
M2TWEOPDU.getEntryAttackAttribute(index: int, attribute: int, sec: int) -> bool?
```

**Deprecated.** eduEntry.primaryStats

Historical: read one weapon attribute off a unit type.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `attribute` | `int` | An attackAttr value. |
| `sec` | `int` | 1 = primary weapon, 2 = secondary. |

**Returns** `bool?`

### getEntryStat

```
M2TWEOPDU.getEntryStat(index: int, eduStat: int, sec: int) -> int?
```

**Deprecated.** eduEntry.primaryStats / eduEntry.primaryDefenseStats

Historical: read one basic stat off a unit type.

`sec` picks the weapon for attack and charge; armour, defence and shield are one block per unit and ignore it.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `eduStat` | `int` | eduStat.armour / defense / shield / attack / charge. |
| `sec` | `int` | 1 = primary weapon, 2 = secondary. |

**Returns** `int?`

### getEopEduEntryByID

```
M2TWEOPDU.getEopEduEntryByID(eopEntryIndex: int) -> eduEntry?
```

Look up a SCRIPT-CREATED unit type by the index it was created with.

| Parameter | Type | Description |
| --- | --- | --- |
| `eopEntryIndex` | `int` |  |

**Returns** `eduEntry?`

### getEopEduEntryIterating

```
M2TWEOPDU.getEopEduEntryIterating(index: int) -> eduEntry?
```

The index-th unit type a script created this session, for looping: `for i = 0, M2TWEOPDU.getEopEntryNum()-1 do`. ⚠ Not an EDU index and not the `eduEntry.index` key - it is a position in the script-created set.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `eduEntry?`

### getEopEntryNum

```
M2TWEOPDU.getEopEntryNum() -> int
```

How many unit types a script has created this session.

**Returns** `int`

### setArmourUpgradeLevel

```
M2TWEOPDU.setArmourUpgradeLevel(index: int, levelidx: int, newlevel: int) -> bool
```

**Deprecated.** eduEntry:setArmourLevel

Historical: set the armour value at which a tier takes over.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `levelidx` | `int` |  |
| `newlevel` | `int` |  |

**Returns** `bool`

### setArmourUpgradeLevelsNum

```
M2TWEOPDU.setArmourUpgradeLevelsNum(index: int, amount: int) -> bool
```

Historical: grow or shrink the armour_ug_levels list. Growing repeats the last value, incremented, which is what the loader's own padding does.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `amount` | `int` |  |

**Returns** `bool`

### setArmourUpgradeModel

```
M2TWEOPDU.setArmourUpgradeModel(index: int, levelidx: int, modelName: string) -> bool
```

**Deprecated.** eduEntry:setArmourModel

Historical: set the battle model an armour tier uses.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `levelidx` | `int` |  |
| `modelName` | `string` |  |

**Returns** `bool`

### setArmourUpgradeModelsNum

```
M2TWEOPDU.setArmourUpgradeModelsNum(index: int, amount: int) -> bool
```

Historical: grow or shrink the armour model grid. Growing repeats the last tier.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `amount` | `int` |  |

**Returns** `bool`

### setEntryAttackAttribute

```
M2TWEOPDU.setEntryAttackAttribute(index: int, attribute: int, enable: bool, sec: int) -> bool
```

**Deprecated.** eduEntry.primaryStats

Historical: set one weapon attribute on a unit type.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `attribute` | `int` | An attackAttr value. |
| `enable` | `bool` |  |
| `sec` | `int` | 1 = primary weapon, 2 = secondary. |

**Returns** `bool`

### setEntryInfoCardTga

```
M2TWEOPDU.setEntryInfoCardTga(eopEnryIndex: int, newInfoCardTga: string) -> bool
```

**Deprecated.** eduEntry.infoCardTga

Historical: set a type's information image.

| Parameter | Type | Description |
| --- | --- | --- |
| `eopEnryIndex` | `int` |  |
| `newInfoCardTga` | `string` |  |

**Returns** `bool`

### setEntryLocalizedDescr

```
M2TWEOPDU.setEntryLocalizedDescr(eopEnryIndex: int, newLocalizedDescr: string) -> bool
```

**Deprecated.** eduEntry.localizedDescription

Historical: set a type's long description.

| Parameter | Type | Description |
| --- | --- | --- |
| `eopEnryIndex` | `int` |  |
| `newLocalizedDescr` | `string` |  |

**Returns** `bool`

### setEntryLocalizedName

```
M2TWEOPDU.setEntryLocalizedName(eopEnryIndex: int, newLocalizedName: string) -> bool
```

**Deprecated.** eduEntry.localizedName

Historical: set a type's displayed name, without a data/text entry.

| Parameter | Type | Description |
| --- | --- | --- |
| `eopEnryIndex` | `int` |  |
| `newLocalizedName` | `string` |  |

**Returns** `bool`

### setEntryLocalizedShortDescr

```
M2TWEOPDU.setEntryLocalizedShortDescr(eopEnryIndex: int, newLocalizedShortDescr: string) -> bool
```

**Deprecated.** eduEntry.localizedDescriptionShort

Historical: set a type's short description.

| Parameter | Type | Description |
| --- | --- | --- |
| `eopEnryIndex` | `int` |  |
| `newLocalizedShortDescr` | `string` |  |

**Returns** `bool`

### setEntrySoldierModel

```
M2TWEOPDU.setEntrySoldierModel(eopEntryIndex: int, newSoldierModel: string) -> bool
```

Set the battle model a unit type's soldiers use, name and binding together.

Refused while a battle is running - the model links belong to the battle's model manager and live soldiers point straight at them.

| Parameter | Type | Description |
| --- | --- | --- |
| `eopEntryIndex` | `int` |  |
| `newSoldierModel` | `string` |  |

**Returns** `bool`

### setEntryStat

```
M2TWEOPDU.setEntryStat(index: int, eduStat: int, value: int, sec: int) -> bool
```

**Deprecated.** eduEntry.primaryStats / eduEntry.primaryDefenseStats

Historical: write one basic stat on a unit type.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `eduStat` | `int` | eduStat.armour / defense / shield / attack / charge. |
| `value` | `int` |  |
| `sec` | `int` | 1 = primary weapon, 2 = secondary. |

**Returns** `bool`

### setEntryUnitCardTga

```
M2TWEOPDU.setEntryUnitCardTga(eopEnryIndex: int, newCardTga: string) -> bool
```

**Deprecated.** eduEntry.unitCardTga

Historical: set a type's unit card image.

| Parameter | Type | Description |
| --- | --- | --- |
| `eopEnryIndex` | `int` |  |
| `newCardTga` | `string` |  |

**Returns** `bool`
