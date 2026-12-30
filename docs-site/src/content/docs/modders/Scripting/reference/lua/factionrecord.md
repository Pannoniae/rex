---
title: "factionRecord"
description: "A faction's descr_sm_factions record."
slug: modders/scripting/reference/lua/factionrecord
titleCaseHeadings: false
---

A faction's descr_sm_factions record. Addressed by faction id and alive for the whole process, including for factions that are not in the campaign. Everything on it is database state, not campaign state: it is NOT saved, and every edit has to be re-applied after a load.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `barbarian` | `bool`<br />read/write | The descr_sm_factions barbarian flag. |
| `canBuildSiegeTowers` | `bool`<br />read/write | Whether the faction can build siege towers. Medieval II only. |
| `canHavePrincess` | `bool`<br />read/write | Whether the faction gets princesses. Medieval II only. |
| `canHomeless` | `bool`<br />read/write | Whether the faction may exist with zero settlements without becoming a horde. Not saved; re-apply after load unless descr_sm_factions has can_homeless yes. |
| `canHorde` | `bool`<br />read/write | Whether the faction becomes a horde when it loses its last settlement. |
| `canSap` | `bool`<br />read/write | Whether the faction can sap walls. |
| `canTransmitPlague` | `bool`<br />read/write | Whether the faction's armies and characters carry and suffer the plague. Medieval II only. |
| `cultureID` | `int`<br />read/write | The record's culture index. Writing moves the record, the live faction built from it and the culture's faction list together - the same operation as `factionStruct.cultureID`, entered from the database side. Unit and building ownership were resolved at load and existing settlements, forts and ports keep their models, so only what is built afterwards uses the new culture. |
| `customBattleAvailability` | `int`<br />read/write | Non-zero when the faction can be picked in a custom battle. |
| `disbandToPools` | `bool`<br />read/write | Whether disbanded units go back into the recruitment pools. Medieval II only. |
| `eastern` | `bool`<br />read/write | The descr_sm_factions eastern flag. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasFamilyTree` | `bool`<br />read/write | Whether the faction has a family tree. Medieval II only. |
| `hordeMaxPercentArmyStack` | `int`<br />read/write | Largest percentage of a stack the horde fills, leaving room for mercenaries. 0-100. |
| `hordeMaxUnits` | `int`<br />read/write | Most units created when this faction hordes. |
| `hordeMinNamedCharacters` | `int`<br />read/write | Fewest named characters a horde keeps. |
| `hordeMinUnits` | `int`<br />read/write | Fewest units created when this faction hordes. |
| `hordeUnitPerSettlementPop` | `int`<br />read/write | How much settlement population converts into one horde unit. Must be positive - it is a divisor, and zero would divide by zero the next time this faction hordes. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `logoIndex` | `int`<br />read/write | UI logo index. Resets on reload. |
| `name` | `string`<br />read/write | The internal faction name from descr_sm_factions.txt. Same storage as `factionStruct.name`, and the same hazard on write: the database's name lookup is a scan over this field. |
| `periodsUnavailableInCustomBattle` | `int`<br />read/write | Bitmask of the unit-availability periods the faction may NOT be picked in. The engine stores the complement, so this reads and writes inverted. Medieval II only. |
| `prefersNavalInvasions` | `int`<br />read/write | How strongly the campaign AI favours invading by sea. |
| `primaryColorBlue` | `int`<br />read/write | Primary colour, blue channel, 0-255. Resets on reload. |
| `primaryColorGreen` | `int`<br />read/write | Primary colour, green channel, 0-255. Resets on reload. |
| `primaryColorRed` | `int`<br />read/write | Primary colour, red channel, 0-255. Resets on reload. |
| `reductionPerHorde` | `int`<br />read/write | How much the maximum drops each time the faction hordes again. |
| `religionID` | `int`<br />read/write | The faction's default religion index, -1 for none. This is the record's default; a live faction's current religion is `factionStruct.religion`. Medieval II only. |
| `roman` | `bool`<br />read/write | The descr_sm_factions roman flag. |
| `secondaryColorBlue` | `int`<br />read/write | Secondary colour, blue channel, 0-255. Resets on reload. |
| `secondaryColorGreen` | `int`<br />read/write | Secondary colour, green channel, 0-255. Resets on reload. |
| `secondaryColorRed` | `int`<br />read/write | Secondary colour, red channel, 0-255. Resets on reload. |
| `shadowedByID` | `int`<br />read/write | The faction id this one shadows, -1 for none. ⚠ The name is a misnomer: it reads the other way round. Kept for compatibility with scripts written against older versions. |
| `shadowingID` | `int`<br />read/write | The faction id that shadows this one, -1 for none. Same naming caveat as `shadowedByID`. |
| `slave` | `bool`<br />read/write | The descr_sm_factions slave flag. This is the record's flag, NOT the campaign's one true slave faction, which is fixed at database open. |
| `smallLogoIndex` | `int`<br />read/write | Small UI logo index. Resets on reload. |
| `spawnsOnRevoltID` | `int`<br />read/write | The faction id spawned when this one revolts, -1 for none. |
| `spawnsOnRevoltOwnerID` | `int`<br />read/write | The faction id this one is spawned by, -1 for none. |
| `standardIndex` | `int`<br />read/write | Which banner set this faction flies, -1 for none. Resets on reload. To make one faction wear another's whole identity for a campaign, use `factionStruct:setFactionBanner` instead - that one is saved. |
| `teutonic` | `bool`<br />read/write | Whether the faction uses the teutonic (elective) succession. Medieval II only. |
| `triumphValue` | `int`<br />read/write | The faction's triumph weight. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getLocalizedName

```
factionRecord:getLocalizedName() -> string
```

The faction's name as shown to the player.

**Returns** `string` — empty when the faction has no localised entry.

### setFactionBattleModel

```
factionRecord:setFactionBattleModel(model: string, characterType: int) -> bool
```

Set the battle model this faction's generals or named characters use.

| Parameter | Type | Description |
| --- | --- | --- |
| `model` | `string` | a battle model name. |
| `characterType` | `int` | general or named character only. |

**Returns** `bool` — whether it was set.

### setFactionStratModel

```
factionRecord:setFactionStratModel(model: string, characterType: int, level: int) -> bool
```

Set the campaign-map model this faction uses for one character type at one rank level. Levels beyond what descr_character.txt declares are refused.

| Parameter | Type | Description |
| --- | --- | --- |
| `model` | `string` | a strat model name. |
| `characterType` | `int` | a characterType enum value. |
| `level` | `int` | 0-based rank level. |

**Returns** `bool` — whether it was set.
