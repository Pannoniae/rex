---
title: "eduEntry"
description: "One record in export_descr_unit: the TYPE a unit is, not a unit."
slug: modders/scripting/reference/lua/eduentry
titleCaseHeadings: false
---

One record in export_descr_unit: the TYPE a unit is, not a unit.

Everything here is live and shared - a write changes the type for every unit of it, everywhere, immediately. ⚠ The engine does not save a change; re-apply it from your own state after a load.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aggressivePush` | `bool`<br />read/write | Sustained melee pressure. |
| `aiCannotSkirmish` | `bool`<br />read/write | The AI may not turn skirmish mode on. |
| `aiCannotToggleFormation` | `bool`<br />read/write | The AI may not switch this unit between loose and close. |
| `aiUnitValue` | `float`<br />read/write | Rough combat power for the whole unit. Same derivation, same caveat. |
| `aiUnitValuePerSoldier` | `float`<br />read/write | The engine's rough combat power per man, morale-adjusted. Derived from the stats; writing it biases the campaign AI's valuation until the next recalculation. |
| `animalDefenseStats` | `defenseStats`<br />read-only | The handled animal's defence block. |
| `animalStats` | `attackStats`<br />read-only | The handled animal's attack (war dogs, pigs). |
| `areaEffect` | `string?`<br />read/write | Area effect the unit carries. Medieval II only. |
| `ArmourCost` | `int`<br />read/write | Historical spelling of `armourCost` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `armourCost` | `int`<br />read/write | Cost of one armour upgrade. |
| `bodyguardPool` | `bool`<br />read/write | Include this bodyguard in the faction's random general-unit rotation. |
| `braceForCharge` | `bool`<br />read/write | Better stationary response to a charge. |
| `canFeignRout` | `bool`<br />read/write | Can feign a rout. |
| `canFormedCharge` | `bool`<br />read/write | Keeps formation through a charge. |
| `canHorde` | `bool`<br />read/write | Can be part of a horde. |
| `canPhalanx` | `bool`<br />read/write | The unit can adopt the phalanx formation. |
| `canRunAmok` | `bool`<br />read/write | Can run amok, as elephants do. |
| `canSap` | `bool`<br />read/write | Can dig a sap under a wall. |
| `canSetupEngines` | `bool`<br />read/write | Can assemble siege engines. |
| `canSkirmish` | `bool?`<br />read/write | Missile unit may skirmish. Medieval II only. |
| `canSwim` | `bool`<br />read/write | Can swim rivers. |
| `cantabrianCircle` | `bool`<br />read/write | Special ability: Cantabrian circle. |
| `canWithdraw` | `bool`<br />read/write | Can withdraw from the battlefield. |
| `capturableEagle` | `bool?`<br />read/write | Can trigger the captured-standard mechanic. Rome only. |
| `cardPicDir` | `string?`<br />read/write | Directory the unit card is looked up in. Medieval II only; nil in Rome, whose record has no per-unit card directory. |
| `category` | `int`<br />read/write | UNIT_CATEGORY: infantry, cavalry, siege, handler, ship, non-combatant. Changing it re-routes which of the attack and defence slots belongs to the soldier, the mount, the engine or the animal. |
| `categoryClassCombo` | `int`<br />read/write | UNIT_PRODUCTION_CATEGORY - the recruitment-screen bucket, normally derived from category + class. Writing it forces the bucket until something re-derives it. |
| `chargeDistance` | `float`<br />read/write | Metres from the enemy at which the unit begins its charge. |
| `class` | `int`<br />read/write | UNIT_CLASS: light, heavy, missile, skirmish, spearmen. |
| `clientKingdomOnlyUnits` | `bool`<br />read/write | Recruitable only by protectorates, when that rule is on. |
| `command` | `bool`<br />read/write | A command unit: raises the morale of units around it. |
| `crusadingUpkeepModifier` | `float?`<br />read/write | Upkeep multiplier while the unit is on crusade. Medieval II only. |
| `customBattleCost` | `int`<br />read/write | Custom-battle price, which is also the engine's 'true cost' measure of the unit's combat worth. |
| `customBattleIncrease` | `int?`<br />read/write | Price penalty applied once the custom-battle quota is exceeded. Medieval II only. |
| `customBattleLimit` | `int?`<br />read/write | How many of this unit cost the normal custom-battle price. Medieval II only. |
| `defaultRanks` | `int`<br />read/write | Default number of ranks in the formation. |
| `desertRaider` | `bool`<br />read/write | Combat bonus on sand. |
| `dictionary` | `string`<br />read/write | The export_descr_unit `dictionary` key: the string-table key the three localised strings and both image names are derived from. |
| `discipline` | `int`<br />read/write | UNIT_DISCIPLINE: low / normal / disciplined / impetuous / berserker. |
| `disciplinedCharge` | `bool`<br />read/write | Tighter, slower-decaying charge bonus. |
| `disciplinedMissile` | `bool`<br />read/write | Missile unit resists fatigue. |
| `druid` | `bool`<br />read/write | Special ability: druid chant. |
| `eduType` | `string`<br />read/write | The record's export_descr_unit name. Renaming moves the key every by-name lookup in the engine goes through and is refused when the new name is already taken; the record's INDEX does not move, because saves and recruitment pools hold it. For a type created by addEopEduEntryFromEDUID this reads "&lt;base>_&lt;eopIndex>", not the base type's own name - that name is taken and two records cannot answer to it. |
| `elitist` | `bool`<br />read/write | Ignores routing morale shock from non-elitist units. |
| `enduringFortitude` | `bool`<br />read/write | Limits each soldier to 1 hit point lost per battle-second. |
| `engineStats` | `attackStats`<br />read-only | The siege engine's attack. |
| `expendable` | `bool`<br />read/write | Routing does not shock non-expendable allies. |
| `extrasCount` | `int`<br />read/write | Animals or engines attached to the unit. Read-only. |
| `fearless` | `bool`<br />read/write | Ignores fear; morale pins at high. |
| `fireByRank` | `bool?`<br />read/write | Only the front rank fires. Medieval II only. |
| `fireDelay` | `int`<br />read/write | Extra AI ticks between volleys, on top of the animation. |
| `forestAmbusher` | `bool`<br />read/write | Combat bonus in dense forest. |
| `freeUpkeepUnit` | `bool`<br />read/write | Eligible for a settlement's free-upkeep slots. |
| `frightenFoot` | `bool`<br />read/write | Frightens enemy infantry. |
| `frightenMounted` | `bool`<br />read/write | Frightens enemy cavalry. |
| `generalUnit` | `bool`<br />read/write | Can be a general's bodyguard. |
| `generalUnitUpgrade` | `bool`<br />read/write | The upgraded bodyguard, used after the reforms. |
| `generation` | `int`<br />read-only | Always 0. Unit types are addressed by id, not by a generation-counted slot - records are never removed from the database, so there is nothing to count. |
| `gunpowderArtillery` | `bool?`<br />read/write | Gunpowder artillery. Medieval II only. |
| `gunpowderUnit` | `bool?`<br />read/write | A gunpowder unit. Medieval II only. |
| `hardy` | `bool`<br />read/write | Legacy stamina level 2. Enabling keeps the strongest level; disabling clears only level 2. |
| `hardyLevel` | `int`<br />read/write | Fatigue points subtracted per update (0..123); hardy_x in EDU. |
| `hasLegionaryName` | `bool`<br />read/write | The same bit as `legio`, spelled out. |
| `hasWagonFort` | `bool?`<br />read/write | Can deploy a wagon fort. Medieval II only. |
| `haveAttributeLegio` | `bool`<br />read/write | The same bit as `legio`. Kept for compatibility with scripts written against older versions. |
| `heavyUnit` | `bool`<br />read/write | Heavy: special morale effects on the enemy. |
| `Height` | `float`<br />read/write | Historical spelling of `height` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `height` | `float`<br />read/write | Soldier height. |
| `hideAnywhere` | `bool`<br />read/write | Can hide on any terrain. |
| `hideForest` | `bool`<br />read/write | Can hide in forest. |
| `hideImprovedForest` | `bool`<br />read/write | Hides in forest better than usual. |
| `hideLongGrass` | `bool`<br />read/write | Can hide in long grass. |
| `immuneArrows` | `bool`<br />read/write | Arrows and bolts cause no damage or impact reaction. |
| `immuneFire` | `bool`<br />read/write | Fire attacks and fiery effects cause no damage or impact reaction. |
| `immuneToPsychology` | `bool?`<br />read/write | Immune to fear effects. Medieval II only. |
| `Index` | `int`<br />read/write | Historical spelling of `index` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `index` | `int`<br />read/write | The type's identity as a script sees it: the number you passed to addEopEduEntryFromEDUID / addEopEduEntryFromFile for a script-created type, and the export_descr_unit record index for one that came from the file. Script-created types keep the number the script chose, so existing scripts can recognise them by testing `index >= 50000`. This row wins over the generic `index` every reference type carries. Use `recordIndex` for the table slot. Assigning re-labels the type; the record slot never moves. |
| `inexhaustible` | `bool`<br />read/write | Never tires. |
| `infiniteAmmo` | `bool`<br />read/write | Never runs out of missiles. |
| `InfoCardTga` | `string`<br />read/write | Historical spelling of `infoCardTga` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `infoCardTga` | `string`<br />read/write | The unit information image name. |
| `infoPicDir` | `string?`<br />read/write | Directory the information image is looked up in. Medieval II only. |
| `intimidate` | `bool`<br />read/write | Low-level fear aura. |
| `isPeasant` | `bool`<br />read/write | Counts as peasantry for population and public-order purposes. |
| `legio` | `bool`<br />read/write | The unit is recruited with a generated legion name. |
| `lifeSteal` | `bool`<br />read/write | Soldiers with lifesteal regain 1 lost HP per enemy soldier killed, capped at the killer's starting health. |
| `localizedDescription` | `string`<br />read/write | The long description shown on the unit information scroll. |
| `localizedDescriptionShort` | `string`<br />read/write | The one-line description used in tooltips. |
| `localizedName` | `string`<br />read/write | The displayed unit name. Setting it needs no entry in data/text - the string is held by the scripting layer and re-applied whenever the engine rebuilds the record's localisation. |
| `Mass` | `float`<br />read/write | Historical spelling of `mass` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `mass` | `float`<br />read/write | Soldier mass. Drives collision shoving and knockback. |
| `mercenaryUnit` | `bool`<br />read/write | A mercenary: hired from a pool, not recruited. |
| `Morale` | `int`<br />read/write | Historical spelling of `morale` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `morale` | `int`<br />read/write | Flat morale bonus. |
| `MoraleLocked` | `bool?`<br />read/write | Historical spelling of `moraleLocked` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `moraleLocked` | `bool?`<br />read/write | Morale never changes. Medieval II only; nil in Rome, whose record has no such bit. |
| `mount` | `mountStruct?`<br />read-only | The descr_mount record this unit rides, or nil when it rides none. The record is shared: every unit type naming the same mount sees the same object, so a write through it changes them all. `mountName` is the same thing by name. |
| `mountDefenseStats` | `defenseStats`<br />read-only | The mount's defence block. |
| `mountEffectCount` | `int`<br />read/write | How many mount effects the record declares. Read-only. |
| `mountName` | `string`<br />read/write | The descr_mount record this cavalry unit rides, by name - what the loader stores and re-resolves from. `mount` is the same record as a `mountStruct` object. |
| `mountStats` | `attackStats`<br />read-only | The mount's own attack. Only elephants and chariots have one; for other cavalry the second parsed weapon goes to the rider instead. |
| `MoveSpeedMod` | `float`<br />read/write | Historical spelling of `moveSpeedMod` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `moveSpeedMod` | `float`<br />read/write | Battle movement-speed multiplier; 1.0 is unmodified. |
| `noCustom` | `bool`<br />read/write | Cannot be used in custom or multiplayer battles. |
| `noScale` | `bool`<br />read/write | Ignores the unit-size multiplier. |
| `officerCount` | `int`<br />read/write | How many officers the unit has. Read-only. |
| `police` | `bool`<br />read/write | Garrison improves public order. |
| `powerCharge` | `bool`<br />read/write | Exceptionally powerful charge. |
| `primaryAnim` | `string?`<br />read-only | Name of the primary-weapon skeleton the bound battle model uses. Read-only: the animation set belongs to descr_model_battle, not to the unit record. Rome keeps only resolved skeleton pointers and reads nil. |
| `primaryDefenseStats` | `defenseStats`<br />read-only | The soldiers' armour, defence skill and shield. |
| `primaryStats` | `attackStats`<br />read-only | The soldiers' primary weapon. |
| `recordIndex` | `int`<br />read/write | The record's real slot in the unit database - what saves, recruitment pools and replays store. Read-only. |
| `recruitCost` | `int`<br />read/write | Recruitment cost in denarii. |
| `recruitPriorityOffset` | `int`<br />read/write | Bias applied to the campaign AI's recruitment preference for this type. |
| `recruitTime` | `int`<br />read/write | Recruitment points the unit costs to raise. |
| `relentless` | `bool`<br />read/write | Accumulates fatigue more slowly. |
| `resistanceProjectiles` | `bool`<br />read/write | Adds 10 effective armour against arrows and bolts. |
| `screechingWomen` | `bool`<br />read/write | Special ability: screeching women. |
| `seaFaring` | `bool`<br />read/write | Can travel by sea without a ship. |
| `secondaryAnim` | `string?`<br />read-only | Name of the secondary-weapon skeleton. Read-only; nil in Rome. |
| `secondaryDefenseStats` | `defenseStats`<br />read-only | ⚠ Despite the name, the siege ENGINE's defence block - it is where the record keeps it, right after the engine's attacks. |
| `secondaryStats` | `attackStats`<br />read-only | The soldiers' secondary weapon. |
| `shielded` | `bool`<br />read/write | Adds 5 effective shield defence against ranged attacks. |
| `singleEntity` | `bool`<br />read/write | Lone hero: the soldier count is the total, general included. |
| `slave` | `bool`<br />read/write | Spawns in revolts wherever it can be recruited. |
| `slightlyHardy` | `bool`<br />read/write | Legacy stamina level 1. Enabling keeps the strongest level; disabling clears only level 1. |
| `Soldier` | `string`<br />read/write | Historical spelling of `soldier` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `soldier` | `string`<br />read/write | The battle model the soldiers use. Setting it re-binds the model, so the soldiers actually change appearance rather than just carrying a new name. Refused while a battle is running. |
| `SoldierCount` | `int`<br />read/write | Historical spelling of `soldierCount` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `soldierCount` | `int`<br />read/write | Men in a normal-size unit, before the unit-size multiplier. |
| `soldiersToLive` | `int?`<br />read/write | Survivors needed to keep the unit alive after a battle. Medieval II only. |
| `stakes` | `bool?`<br />read/write | Special ability: sharpened stakes. Medieval II only. |
| `startNotSkirmishing` | `bool?`<br />read/write | Deploys with skirmish mode off. Medieval II only. |
| `StatCost1` | `int`<br />read/write | Historical spelling of `recruitTime` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatCost2` | `int`<br />read/write | Historical spelling of `recruitCost` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatCost3` | `int`<br />read/write | Historical spelling of `upkeepCost` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatCost4` | `int`<br />read/write | Historical spelling of `weaponCost` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatCost5` | `int`<br />read/write | Historical spelling of `armourCost` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatCost6` | `int`<br />read/write | Historical spelling of `customBattleCost` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatCost7` | `int?`<br />read/write | Historical spelling of `customBattleIncrease` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatCost8` | `int?`<br />read/write | Historical spelling of `customBattleLimit` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatFood1` | `int`<br />read/write | Historical spelling of `statFood1` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `statFood1` | `int`<br />read/write | Base food consumption. |
| `StatFood2` | `int`<br />read/write | Historical spelling of `statFood2` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `statFood2` | `int`<br />read/write | Base food storage, in the same units as consumption. |
| `statForest` | `int`<br />read/write | Combat modifier in forest, -6..6. |
| `StatGround1` | `int`<br />read/write | Historical spelling of `statScrub` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatGround2` | `int`<br />read/write | Historical spelling of `statSand` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatGround3` | `int`<br />read/write | Historical spelling of `statForest` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatGround4` | `int`<br />read/write | Historical spelling of `statSnow` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `StatHealth` | `int`<br />read/write | Historical spelling of `statHealth` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `statHealth` | `int`<br />read/write | Hit points per soldier. |
| `StatHealthAnimal` | `int`<br />read/write | Historical spelling of `statHealthAnimal` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `statHealthAnimal` | `int`<br />read/write | Hit points per animal or extra (war dog, elephant, ...). |
| `StatHeat` | `int`<br />read/write | Historical spelling of `statHeat` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `statHeat` | `int`<br />read/write | Fatigue modifier, -20..20. Heavier armour costs more here. |
| `statSand` | `int`<br />read/write | Combat modifier on sand, -6..6. |
| `statScrub` | `int`<br />read/write | Combat modifier on scrubland, -6..6. |
| `statSnow` | `int`<br />read/write | Combat modifier in snow, -6..6. |
| `steadfast` | `bool`<br />read/write | Reduced morale shock from nearby routers. |
| `tertiaryStats` | `attackStats?`<br />read-only | ⚠ Despite the name, the siege engine's SECOND attack - the one a trebuchet throws cows with. It sits where the record puts the engine block's second weapon, immediately after `engineStats`. Rome has no third attack slot and reads nil. |
| `training` | `int`<br />read/write | UNIT_TRAINING: untrained / trained / highly trained. |
| `troublemaker` | `bool?`<br />read/write | Garrison worsens order and income. Medieval II only. |
| `Type` | `string`<br />read/write | Historical spelling of `eduType` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `UnitCardTga` | `string`<br />read/write | Historical spelling of `unitCardTga` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `unitCardTga` | `string`<br />read/write | The unit card image name. Survives a later rename of the dictionary key. |
| `UnitCreatedCounter` | `int`<br />read/write | Historical spelling of `unitCreatedCounter` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `unitCreatedCounter` | `int`<br />read/write | How many units of this type have been created this session. |
| `UnitSpacingFrontToBackClose` | `float`<br />read/write | Historical spelling of `unitSpacingFrontToBackClose` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `unitSpacingFrontToBackClose` | `float`<br />read/write | Close-formation rank spacing. |
| `UnitSpacingFrontToBackLoose` | `float`<br />read/write | Historical spelling of `unitSpacingFrontToBackLoose` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `unitSpacingFrontToBackLoose` | `float`<br />read/write | Loose-formation rank spacing. |
| `UnitSpacingSideToSideClose` | `float`<br />read/write | Historical spelling of `unitSpacingSideToSideClose` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `unitSpacingSideToSideClose` | `float`<br />read/write | Close-formation file spacing. |
| `UnitSpacingSideToSideLoose` | `float`<br />read/write | Historical spelling of `unitSpacingSideToSideLoose` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `unitSpacingSideToSideLoose` | `float`<br />read/write | Loose-formation file spacing. |
| `upkeepCost` | `int`<br />read/write | Per-turn upkeep in denarii. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `veryHardy` | `bool`<br />read/write | Legacy stamina level 4. Enabling keeps the strongest level; disabling clears only level 4. |
| `voiceType` | `int`<br />read/write | Which voice set the unit speaks with. |
| `warCry` | `bool`<br />read/write | Special ability: war cry. |
| `weaponCost` | `int`<br />read/write | Cost of one weapon upgrade. |
| `Width` | `float`<br />read/write | Historical spelling of `width` - the same field, kept for compatibility with scripts written against older versions (renamed 2023-11-26, aa0852e6). |
| `width` | `float`<br />read/write | Soldier collision RADIUS, which is what the engine calls the unit's width; close formation spacing is derived from it. |

## Methods

### getArmourLevel

```
eduEntry:getArmourLevel(index: int) -> int
```

The armour value at which a tier takes over. -1 when the index is out of range.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `int`

### getArmourLevelNum

```
eduEntry:getArmourLevelNum() -> int
```

How many entries the armour_ug_levels line has.

**Returns** `int`

### getArmourModel

```
eduEntry:getArmourModel(index: int) -> string
```

The battle model a tier uses. Empty string when the index is out of range.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `string`

### getArmourModelNum

```
eduEntry:getArmourModelNum() -> int
```

How many armour tiers the model grid has.

**Returns** `int`

### hasAttribute

```
eduEntry:hasAttribute(attributeName: string) -> bool
```

Whether the record carries an export_descr_unit attribute, by its keyword.

| Parameter | Type | Description |
| --- | --- | --- |
| `attributeName` | `string` |  |

**Returns** `bool`

### hasEraOwnership

```
eduEntry:hasEraOwnership(era: int, factionID: int) -> bool
```

Whether a faction may field this type in a given availability period (0-3). Rome has no periods and answers with the flat ownership.

| Parameter | Type | Description |
| --- | --- | --- |
| `era` | `int` |  |
| `factionID` | `int` |  |

**Returns** `bool`

### hasOwnership

```
eduEntry:hasOwnership(factionID: int) -> bool
```

Whether a faction may field this unit type.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### setArmourLevel

```
eduEntry:setArmourLevel(index: int, level: int) -> bool
```

Set the armour value at which a tier takes over.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `level` | `int` |  |

**Returns** `bool`

### setArmourModel

```
eduEntry:setArmourModel(index: int, model: string) -> bool
```

Set the battle model an armour tier uses.

The model grid is [tier][variant] - the soldier-variation feature - so this collapses the tier to exactly the one model named. Refused while a battle is running: the model links are held by live soldiers.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `model` | `string` |  |

**Returns** `bool`

### setEraOwnership

```
eduEntry:setEraOwnership(era: int, factionID: int, owned: bool) -> bool
```

Grant or revoke period ownership. Medieval II only; refused in Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `era` | `int` |  |
| `factionID` | `int` |  |
| `owned` | `bool` |  |

**Returns** `bool`

### setOwnerShip

```
eduEntry:setOwnerShip(factionID: int, setOwnership: bool) -> bool
```

**Deprecated.** setOwnership

Historical spelling of `setOwnership` - the same write, kept for compatibility with scripts written against older versions (fixed 2024-06, a69bd2d4).

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |
| `setOwnership` | `bool` |  |

**Returns** `bool` — False when the faction id is out of range.

### setOwnership

```
eduEntry:setOwnership(factionID: int, setOwnership: bool) -> bool
```

Grant or revoke a faction's ownership of this unit type.

The ownership TOKENS are edited, not the resulting bitmask, because the mask is folded from the tokens and a bare mask edit would be undone by the next recalculation. Revoking from a type owned via a culture name or `all` expands the list to the factions it currently resolves to, minus this one.

Existing recruitment pools are game state and are NOT purged: a unit already in a queue stays there.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |
| `setOwnership` | `bool` |  |

**Returns** `bool` — False when the faction id is out of range.
