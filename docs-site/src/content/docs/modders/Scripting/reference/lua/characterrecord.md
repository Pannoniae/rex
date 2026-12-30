---
title: "characterRecord"
description: "The persistent half of a character: names, attributes, traits, ancillaries, family, life and death."
slug: modders/scripting/reference/lua/characterrecord
titleCaseHeadings: false
---

The persistent half of a character: names, attributes, traits, ancillaries, family, life and death. EVERY named character has one, including dead ones, wives, children and characters who are off the map - which is exactly the set `character` does not cover.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `age` | `int`<br />read/write | The character's age in years. |
| `ambush` | `int`<br />read/write | Ambush bonus. |
| `ancNum` | `int`<br />read/write | How many ancillaries this character holds. Can be LOWERED, which removes the ones past the new count through the engine's own path so their attribute effects come back off. Raising it is refused - name the ancillary you want with `addAncillary`. |
| `artilleryCommand` | `int`<br />read/write | Artillery command. Medieval II only. |
| `assassination` | `int`<br />read/write | Assassination skill. Medieval II only. |
| `attack` | `int`<br />read/write | Attack bonus. |
| `authority` | `int`<br />read/write | Authority. Medieval II only; reads nil in Rome. |
| `battleSurgery` | `int`<br />read/write | Battle surgery. |
| `bodyguardSize` | `int`<br />read/write | Bodyguard size bonus. Medieval II only. |
| `bodyguardValour` | `int`<br />read/write | Bodyguard valour. |
| `boldness` | `int`<br />read/write | Boldness. Medieval II only. |
| `bribeResistance` | `int`<br />read/write | Bribe resistance. |
| `bribery` | `int`<br />read/write | Bribery skill. |
| `cavalryCommand` | `int`<br />read/write | Cavalry command. |
| `character` | `character`<br />read/write | The on-map character, or nil for a dead, off-map, wife or child record. Read-only, and genuinely so: the character holds its record by C++ REFERENCE, bound in its constructor, so the pair cannot be re-pointed from either end. `character.characterRecord` is the same refusal. |
| `charm` | `int`<br />read/write | Charm. Medieval II only. |
| `children` | `characterRecord[]`<br />read-only | The same array as `childs`. Kept for compatibility with scripts written against older versions. |
| `childs` | `characterRecord[]`<br />read-only | The character's children, as a 1-based array. Women have none. |
| `chivalryAndDread` | `int`<br />read/write | ONE signed value: positive is chivalry, negative is dread. Medieval II only. |
| `combatVsFaction` | `int[]`<br />read-only | This character's combat bonus against each faction, as a 1-based array. Medieval II only. The array grows past faction 31 with the overflow attribute slots. |
| `combatVsReligion` | `int[]`<br />read-only | This character's combat bonus against each religion, as a 1-based array (entry 1 is religion 0). Medieval II only - the array is empty in Rome, which has a per-CULTURE axis instead. The array grows with the religion count. |
| `command` | `int`<br />read/write | Command. |
| `construction` | `int`<br />read/write | Construction bonus. |
| `deathType` | `int`<br />read/write | How the character died, as a deathType enum value; 0 means alive. The two games' enums diverge after `executed`, so compare against the deathType table rather than a number. |
| `defence` | `int`<br />read/write | Defence bonus. |
| `disposition` | `int`<br />read/write | Disposition. Medieval II only. |
| `electability` | `int`<br />read/write | Electability. |
| `eligibility` | `int`<br />read/write | Eligibility. Medieval II only. |
| `faction` | `factionStruct`<br />read/write | The faction that owns this record. Writable: for a record with a character on the map this is `character:switchFaction` - the whole transfer, stack and bodyguard included - and for an off-map or dead record it is the engine's own detach/attach on the two record lists. Refused for a faction leader or heir, and for half of a marriage alliance. |
| `farming` | `int`<br />read/write | Farming bonus. |
| `fertility` | `int`<br />read/write | Fertility. |
| `finance` | `int`<br />read/write | Finance. Medieval II only. |
| `footInTheDoor` | `int`<br />read/write | Foot in the door. |
| `fullName` | `string`<br />read/write | The internal first and surname as one label, which is what a campaign script looks a character up by. Writable: it overrides what the record answers to, and nothing else derives from it. Rebuilt from the two parts on the next rename or title change, and not saved - write `shortName` / `lastName` to change the NAME rather than the lookup key. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `generosity` | `int`<br />read/write | Generosity. Medieval II only. |
| `gunpowderCommand` | `int`<br />read/write | Gunpowder command. Medieval II only. |
| `health` | `int`<br />read/write | Settlement health bonus. |
| `heresyImmunity` | `int`<br />read/write | Heresy immunity. Medieval II only. |
| `hitpoints` | `int`<br />read/write | Hit points. Generals start at 5 and can reach 10 from traits and ancillaries; values above 10 are stored but the effective cap is 10. |
| `index` | `int`<br />read/write | This record's position in its faction's record list - the index `factionStruct:getCharacterRecord()` takes. Read-only: the record stores no such number, the getter finds it by scanning the faction's list, and the faction offers no way to put a record in a chosen slot (only append and swap-remove). The order is not stable either - the engine moves the last record into the freed slot whenever one leaves - so the number is not something to hold on to. Use `label` to name a character. |
| `infantryCommand` | `int`<br />read/write | Infantry command. |
| `influence` | `int`<br />read/write | Influence. |
| `isAlive` | `bool`<br />read/write | Whether this character is alive. Writing it flips the flag ONLY - it neither kills nor resurrects. Use `character:kill()`. |
| `isChild` | `bool`<br />read/write | Whether this character has not yet come of age. |
| `isFamily` | `bool`<br />read/write | Whether this character hangs on the family tree. |
| `isFamilyHead` | `bool`<br />read/write | Whether this character sits at the top of the family tree. |
| `isMale` | `bool`<br />read/write | Sex. |
| `kills` | `int`<br />read/write | The character's kill count, which feeds the experience level. |
| `label` | `string`<br />read/write | The script label this character can be addressed by. Medieval II only; reads empty and refuses writes in Rome, which has no script labels. |
| `lastName` | `string`<br />read/write | The INTERNAL surname. Same re-spelling as `shortName`. |
| `law` | `int`<br />read/write | Law bonus. |
| `level` | `int`<br />read/write | The character's hidden level, which picks the strategy model variant (0 regular, 1 heir, 2 leader in a typical three-line descr_character block). Both games. |
| `lineOfSight` | `int`<br />read/write | Line of sight. Writing it refreshes the faction's fog of war around this character. |
| `localizedDisplayName` | `string`<br />read/write | The name the player sees, title and epithet included. Writable as free text. Rebuilt from the parts whenever the leader or heir flags move or the character is renamed, and not saved, so an override has to be re-applied from a load handler - which is why EOP kept a side table. |
| `localPopularity` | `int`<br />read/write | Local popularity. |
| `looting` | `int`<br />read/write | Looting bonus. |
| `loyalty` | `int`<br />read/write | Loyalty. |
| `magic` | `int`<br />read/write | Magic. Medieval II only. |
| `management` | `int`<br />read/write | Management - a hidden attribute on Medieval II, one of the five visible ones in Rome. |
| `mining` | `int`<br />read/write | Mining bonus. |
| `modelName` | `string`<br />read/write | The per-character battle model override, or empty for none. Medieval II: a battle_models.modeldb entry. Rome: a descr_model_battle.txt type. |
| `movementPointsBonus` | `int`<br />read/write | Movement point bonus - the source of `character.movePointsModifier`. |
| `nameFaction` | `int`<br />read/write | Which faction's name list this character's names come from. Medieval II only; Rome always resolves against the original faction and refuses writes. |
| `navalCommand` | `int`<br />read/write | Naval command. |
| `nightBattle` | `int`<br />read/write | Night battle bonus. |
| `numberOfChildren` | `int`<br />read/write | How many children this character has. Can be LOWERED, which disowns the children past the new count for real - they are not destroyed, they lose their father the way the engine's own removal does. Raising it is refused: there is no record to put in a new slot, and every family-tree walk in the engine would dereference the null. Use `birthChild` or an adoption. |
| `originalFaction` | `int`<br />read/write | The faction that created this character - the sub-faction id names, models and portraits are drawn from. |
| `parent` | `characterRecord`<br />read/write | The character's father. Writing re-parents through the engine so the father's children list follows. |
| `personalSecurity` | `int`<br />read/write | Personal security. |
| `piety` | `int`<br />read/write | Piety. Medieval II only. |
| `portrait` | `string`<br />read/write | The large portrait texture path. There is no young/old portrait pair: there is the big portrait and the small UI card, and this is the big one. |
| `portrait2` | `string`<br />read/write | The small UI card texture path, not a second age-based portrait; see the note on `portrait`. |
| `portrait_custom` | `string`<br />read/write | The folder name under data/ui/custom_portraits. Setting it makes both textures come from that folder. |
| `portraitIndex` | `int`<br />read/write | Which slot of the portrait pool this character was allocated, or -1. |
| `publicSecurity` | `int`<br />read/write | Public security. |
| `purity` | `int`<br />read/write | Purity. Medieval II only. |
| `sabotage` | `int`<br />read/write | Sabotage skill. Medieval II only. |
| `savedDisplayEpithet` | `string`<br />read/write | The localised epithet. It borrows a trait level's epithet string, so the epithets a character can have are the ones its traits define: only CLEARING it is a write, by assigning "", and raising a trait is how a different one is awarded. |
| `savedDisplayLastName` | `string`<br />read/write | The localised surname. Read-only for the same reason - it borrows a names-file entry; use `lastName`. |
| `savedDisplayName` | `string`<br />read/write | The localised first name. Read-only, and genuinely so: the record BORROWS one of the names the names file defines rather than owning a string, so there is nowhere to put free text. Picking a different one is `shortName`; overriding the assembled name is `localizedDisplayName`. |
| `seasonOfBirth` | `int`<br />read/write | The season of birth, 0 winter to 3 autumn. |
| `seasonOfDeath` | `int`<br />read/write | The season of death. |
| `shortName` | `string`<br />read/write | The INTERNAL first name, as spelled in the names file. Writing it re-spells the whole name through the engine so the display name and all three labels stay consistent. |
| `siegeAttack` | `int`<br />read/write | Siege attack bonus. |
| `siegeDefense` | `int`<br />read/write | Siege defence bonus. The row name uses the American spelling. |
| `siegeEngineering` | `int`<br />read/write | Siege engineering. |
| `spouse` | `characterRecord`<br />read/write | The character's spouse. Writing marries the two properly - surname change, log entry and the cross-faction diplomatic marriage on Medieval II. Refused when either is already married. |
| `squalor` | `int`<br />read/write | Squalor modifier. |
| `status` | `int`<br />read/write | The four status bits as one number: 1 leader, 2 heir, 4 was-leader, 8 off-map (Medieval II only). Writing goes through the engine's setters, which also regenerate the displayed title, so a demoted leader does not keep the old one. |
| `subterfuge` | `int`<br />read/write | Subterfuge. |
| `taxCollection` | `int`<br />read/write | Tax collection bonus. |
| `trading` | `int`<br />read/write | Trade bonus. |
| `trainingAgents` | `int`<br />read/write | Agent training bonus. |
| `trainingAnimalUnits` | `int`<br />read/write | Animal unit training bonus. |
| `trainingUnits` | `int`<br />read/write | Unit training bonus. |
| `traitCount` | `int`<br />read-only | How many traits this character holds. |
| `troopMorale` | `int`<br />read/write | Troop morale bonus. |
| `unorthodoxy` | `int`<br />read/write | Unorthodoxy. Medieval II only. |
| `unrest` | `int`<br />read/write | Unrest modifier. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `violence` | `int`<br />read/write | Violence. Medieval II only. |
| `wasLeader` | `bool`<br />read/write | Whether this character was ever the faction leader. |
| `wasMarriageAlliance` | `bool`<br />read/write | Whether this character's marriage created a diplomatic alliance. Medieval II only. |
| `yearOfBirth` | `float`<br />read/write | The year of birth. Fractional: with four turns per year a spring birth reads x.25. |
| `yearOfDeath` | `float`<br />read/write | The year of death. |

## Methods

### acquireAncillary

```
characterRecord:acquireAncillary(ancillaryName: string, noDuplicate: bool) -> bool
```

The same engine call as `addAncillary`, with an optional duplicate check.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillaryName` | `string` |  |
| `noDuplicate` | `bool` | skip when the character already has it. |

**Returns** `bool` — whether it was added.

### addAncillary

```
characterRecord:addAncillary(ancillary: string|table) -> bool
```

Give the character an ancillary by its export_descr_ancillaries.txt name. Applies the attribute effects, enforces the unique-per-game rule and fires the acquired-ancillary trigger.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillary` | `string|table` | The name, or a table with a `name` field. |

**Returns** `bool` — false for an unknown name or when the engine refused.

### addTrait

```
characterRecord:addTrait(traitName: string, traitLevel: int) -> bool
```

Give the character a trait at a level. Case sensitive. A level above the trait's maximum is clamped; an existing instance is removed first, including its attribute effects, and the anti-trait rules run.

| Parameter | Type | Description |
| --- | --- | --- |
| `traitName` | `string` | the internal name from export_descr_character_traits.txt. |
| `traitLevel` | `int` |  |

**Returns** `bool` — false for an unknown trait name, or when the character did not end up with the trait (cannot hold traits, or an anti-trait cancelled it).

### addTraitPoints

```
characterRecord:addTraitPoints(traitName: string, points: int) -> bool
```

Add trait points, crossing level thresholds up or down and running the anti-trait drain exactly as an event trigger would. Case sensitive.

| Parameter | Type | Description |
| --- | --- | --- |
| `traitName` | `string` |  |
| `points` | `int` | may be negative. |

**Returns** `bool` — false for an unknown trait name.

### birthChild

```
characterRecord:birthChild(name: string, lastName: string, age: int, isMale: bool, isAlive: bool) -> characterRecord?
```

Give this character a child. The character must be male, married and below the children cap.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | "random_name" or empty draws one. |
| `lastName` | `string` | empty takes the father's surname. |
| `age` | `int` |  |
| `isMale` | `bool` |  |
| `isAlive` | `bool` |  |

**Returns** `characterRecord?` — the child, or nil when a check refused.

### createMessageMarriageProposal

```
characterRecord:createMessageMarriageProposal() -> characterRecord?
```

Create a marriage candidate of the opposite sex, with an age drawn inside the campaign database's marriage window - a wife for a son, a husband for a daughter. Rome can only do the husband direction.

**Returns** `characterRecord?` — the candidate, or nil.

### getAncillary

```
characterRecord:getAncillary(index: int) -> ancillary?
```

One held ancillary by index, 0-based. What you get back is the DATABASE entry, shared by every holder - editing it edits it for everyone.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. ancNum-1. |

**Returns** `ancillary?` — nil when out of range.

### getEopSetModel

```
characterRecord:getEopSetModel() -> string
```

The per-character battle model override - the same value `modelName` reads. Kept for compatibility with scripts written against older versions.

**Returns** `string` — empty when no override is set.

### getTrait

```
characterRecord:getTrait(index: int) -> traitContainer?
```

One trait by list position, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. traitCount-1. |

**Returns** `traitContainer?` — nil when out of range. `traitStruct` and `traitContainer` are one and the same node - `.traitInfo` returns the node itself.

### getTraitLevel

```
characterRecord:getTraitLevel(traitName: string) -> int
```

The level of a trait the character holds. Case sensitive.

| Parameter | Type | Description |
| --- | --- | --- |
| `traitName` | `string` |  |

**Returns** `int` — 0 when the character does not have it.

### getTraits

```
characterRecord:getTraits() -> traitContainer?
```

The head of the character's trait list; walk it with `.nextTrait`.

**Returns** `traitContainer?` — nil when the character has no traits.

### giveRandomName

```
characterRecord:giveRandomName(nameFactionId: int) -> bool
```

Draw a fresh first name and surname from a faction's name list and re-spell the character with them.

| Parameter | Type | Description |
| --- | --- | --- |
| `nameFactionId` | `int` |  |

**Returns** `bool` — false for an out-of-range faction id.

### giveRandomPortrait

```
characterRecord:giveRandomPortrait(cultureID: int, religionID: int) -> bool
```

Re-roll this character's portrait out of the engine's pool. The cultureID and religionID arguments are accepted and IGNORED: the allocator keys on the record's own faction and original faction, not on an arbitrary culture.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureID` | `int` | ignored. |
| `religionID` | `int` | ignored. |

**Returns** `bool` — false when the record has no faction.

### giveValidLabel

```
characterRecord:giveValidLabel() -> string
```

Return this character's label, inventing an unused `<shortName>_eop_<n>` and assigning it when there is none. Medieval II only.

**Returns** `string` — the label, or empty in Rome.

### hasAncillary

```
characterRecord:hasAncillary(ancName: string) -> bool
```

Whether the character holds a named ancillary.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancName` | `string` |  |

**Returns** `bool`

### hasAncType

```
characterRecord:hasAncType(ancType: string) -> bool
```

Whether the character holds any ancillary of a type ("ancillary", "holy_relic", "title", ...). Medieval II only - Rome's ancillary records have no type field, so this is always false there.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancType` | `string` |  |

**Returns** `bool`

### isHeir

```
characterRecord:isHeir() -> bool
```

Whether this character is the faction heir.

**Returns** `bool`

### isLeader

```
characterRecord:isLeader() -> bool
```

Whether this character is the faction leader.

**Returns** `bool`

### isOffMap

```
characterRecord:isOffMap() -> bool
```

Whether this character is off the map. Medieval II only; always false in Rome, which has no off-map list.

**Returns** `bool`

### marryWife

```
characterRecord:marryWife(name: string, age: int) -> characterRecord?
```

Create a wife for this character and marry her to him.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | "random_name" or empty draws one. |
| `age` | `int` |  |

**Returns** `characterRecord?` — the wife, or nil when he is female or already married.

### removeAncillary

```
characterRecord:removeAncillary(ancillary: ancillary) -> bool
```

Take an ancillary away, undoing its attribute effects.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillary` | `ancillary` | from `getAncillary`. |

**Returns** `bool` — false when the character does not hold it.

### removeEpithet

```
characterRecord:removeEpithet() -> bool
```

Drop the character's epithet and rebuild the display name without it.

**Returns** `bool` — false when there was no epithet.

### removeTrait

```
characterRecord:removeTrait(traitName: string) -> bool
```

Take a trait away, undoing its attribute effects. Case sensitive.

| Parameter | Type | Description |
| --- | --- | --- |
| `traitName` | `string` |  |

**Returns** `bool` — false for an unknown trait, or one the character does not have.

### setAsHeir

```
characterRecord:setAsHeir(onlyHeir: bool) -> bool
```

Make this character the faction heir. The engine has exactly one heir slot, so the `onlyHeir` argument is accepted and ignored.

| Parameter | Type | Description |
| --- | --- | --- |
| `onlyHeir` | `bool` | accepted and ignored. |

**Returns** `bool` — false for a dead or factionless record.

### setPortrait

```
characterRecord:setPortrait(portraitPath: string) -> bool
```

Point both portrait textures at one path.

| Parameter | Type | Description |
| --- | --- | --- |
| `portraitPath` | `string` | relative to the mod folder. |

**Returns** `bool` — false for an empty path.

### transferAncillary

```
characterRecord:transferAncillary(ancillary: ancillary, to: characterRecord) -> bool
```

Move a held ancillary to another character, its effects with it, through the engine's own transfer: both must be alive on the map and the same kind of character, the receiver must be able to take it, and in Medieval II the ancillary must be transferable. No faction or position rule.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillary` | `ancillary` | one this character holds, from `getAncillary`. |
| `to` | `characterRecord` | the character receiving it. |

**Returns** `bool` — false when the transfer was refused.
