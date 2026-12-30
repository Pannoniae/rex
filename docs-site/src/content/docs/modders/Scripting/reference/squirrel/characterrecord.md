---
title: "CharacterRecord"
description: "The persistent half of a character: names, attributes, traits, ancillaries, family, life and death."
slug: modders/scripting/reference/squirrel/characterrecord
titleCaseHeadings: false
---

The persistent half of a character: names, attributes, traits, ancillaries, family, life and death. Every named character has one, including dead ones, wives, children and characters who are off the map.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `age` | `int`<br />read/write | Age in years. |
| `ambush` | `int`<br />read/write | Ambush bonus. |
| `ancillaryCount` | `int`<br />read/write | How many ancillaries this character holds. Can be LOWERED, which removes the ones past the new count through the engine's own path so their attribute effects come back off. Raising it is refused - name the one you want with `addAncillary`. |
| `artilleryCommand` | `int`<br />read/write | Artillery command. Medieval II only. |
| `assassination` | `int`<br />read/write | Assassination skill. Medieval II only. |
| `attack` | `int`<br />read/write | Attack bonus. |
| `authority` | `int`<br />read/write | Authority. Medieval II only. |
| `bannerSymbol` | `string`<br />read/write | The banner symbol this character flies, named as it was registered with game.models.addBanner, or "" for the faction's own. It beats the faction and rebel standards. Saved. Setting a name that is not registered yet is allowed - the two calls may come in either order. |
| `battleModel` | `string`<br />read/write | The per-character battle model override, or "" for none. |
| `battleSurgery` | `int`<br />read/write | Battle surgery. |
| `birthSeason` | `int`<br />read/write | Season of birth, 0 winter to 3 autumn. |
| `birthYear` | `float`<br />read/write | Year of birth. Fractional: with four turns per year a spring birth reads x.25. |
| `bodyguardSize` | `int`<br />read/write | Bodyguard size bonus. Medieval II only. |
| `bodyguardValour` | `int`<br />read/write | Bodyguard valour. |
| `boldness` | `int`<br />read/write | Boldness. Medieval II only. |
| `bribery` | `int`<br />read/write | Bribery skill. |
| `briberyResistance` | `int`<br />read/write | Bribe resistance. |
| `cardPath` | `string`<br />read/write | The small UI card texture path. |
| `cavalryCommand` | `int`<br />read/write | Cavalry command. |
| `character` | `Character`<br />read-only | The on-map character, or null for a dead, off-map, wife or child record. Read-only: the character holds its record by C++ reference, bound in its constructor, so the pair cannot be re-pointed from either end. |
| `charm` | `int`<br />read/write | Charm. Medieval II only. |
| `childCount` | `int`<br />read/write | How many children. Can be LOWERED, which disowns the ones past the new count for real - they are not destroyed, they lose their father the way the engine's own removal does. Raising it is refused: there is no record to put in a new slot and every family-tree walk would dereference the null. |
| `chivalry` | `int`<br />read/write | ONE signed value: positive is chivalry, negative is dread. Medieval II only. |
| `command` | `int`<br />read/write | Command. |
| `construction` | `int`<br />read/write | Construction bonus. |
| `customPortraitFolder` | `string`<br />read/write | The folder under data/ui/custom_portraits. Setting it makes both textures come from there. |
| `deathSeason` | `int`<br />read/write | Season of death. |
| `deathType` | `int`<br />read/write | How the character died; 0 means alive. The two games' enums diverge after `executed`, so compare against the enum table. |
| `deathYear` | `float`<br />read/write | Year of death. |
| `defence` | `int`<br />read/write | Defence bonus. |
| `displayEpithet` | `string`<br />read/write | The localised epithet. It borrows a trait level's epithet string, so only CLEARING it is a write - assign "" - and raising a trait is how a different one is awarded. |
| `displayFirstName` | `string`<br />read-only | The localised first name. Read-only: the record BORROWS a names-file entry rather than owning a string, so there is nowhere to put free text. Pick a different one with `shortName`, or override the assembled name with `displayName`. |
| `displayLastName` | `string`<br />read-only | The localised surname. Read-only for the same reason; use `lastName`. |
| `displayName` | `string`<br />read/write | The name the player sees, title and epithet included. Writable as free text, but rebuilt from the parts whenever the leader or heir flags move or the character is renamed, and not saved - re-apply it from a load handler. |
| `disposition` | `int`<br />read/write | Disposition. Medieval II only. |
| `electability` | `int`<br />read/write | Electability. |
| `eligibility` | `int`<br />read/write | Eligibility. Medieval II only. |
| `faction` | `Faction`<br />read/write | The faction that owns this record. For a record with a character on the map this is `Character.switchFaction` - the whole transfer, stack and bodyguard included - and for an off-map or dead record it is the engine's own detach and attach on the two record lists. Refused for a faction leader or heir, and for half of a marriage alliance. |
| `farming` | `int`<br />read/write | Farming bonus. |
| `fertility` | `int`<br />read/write | Fertility. |
| `finance` | `int`<br />read/write | Finance. Medieval II only. |
| `footInTheDoor` | `int`<br />read/write | Foot in the door. |
| `fullName` | `string`<br />read/write | The internal first and surname as one label - what a campaign script looks a character up by. Writing it overrides what the record answers to and nothing else derives from it, but it is rebuilt from the two parts on the next rename or title change and is not saved. Write `shortName` / `lastName` to change the name itself. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `generosity` | `int`<br />read/write | Generosity. Medieval II only. |
| `grainTrading` | `int`<br />read/write | Grain trading. Rome only. |
| `gunpowderCommand` | `int`<br />read/write | Gunpowder command. Medieval II only. |
| `health` | `int`<br />read/write | Settlement health bonus. |
| `heresyImmunity` | `int`<br />read/write | Heresy immunity. Medieval II only. |
| `hitPoints` | `int`<br />read/write | Hit points. Generals start at 5 and can reach 10 from traits and ancillaries; the effective cap is 10. |
| `index` | `int`<br />read-only | This record's position in its faction's record list. Read-only: the record stores no such number - it is found by scanning the list - and the faction offers no move-to-slot call, only append and swap-remove. The order is not stable anyway: the engine moves the last record into the freed slot whenever one leaves. Use `label`. |
| `infantryCommand` | `int`<br />read/write | Infantry command. |
| `influence` | `int`<br />read/write | Influence. |
| `isAlive` | `bool`<br />read/write | Whether the character is alive. Writing flips the flag ONLY - it neither kills nor resurrects. Use `Character.kill()`. |
| `isChild` | `bool`<br />read/write | Whether the character is not yet of age. |
| `isFamilyHead` | `bool`<br />read/write | Whether the character heads the family tree. |
| `isFamilyMember` | `bool`<br />read/write | Whether the character hangs on the family tree. |
| `isMale` | `bool`<br />read/write | Sex. |
| `kills` | `int`<br />read/write | Kill count; feeds the experience level. |
| `label` | `string`<br />read/write | The script label this character can be addressed by. Medieval II only. |
| `lastName` | `string`<br />read/write | The internal surname. |
| `law` | `int`<br />read/write | Law bonus. |
| `level` | `int`<br />read/write | The hidden character level, which picks the strategy model variant. Both games. |
| `lineOfSight` | `int`<br />read/write | Line of sight. Writing it refreshes the faction's fog of war around this character. |
| `localPopularity` | `int`<br />read/write | Local popularity. |
| `looting` | `int`<br />read/write | Looting bonus. |
| `loyalty` | `int`<br />read/write | Loyalty. |
| `magic` | `int`<br />read/write | Magic. Medieval II only. |
| `management` | `int`<br />read/write | Management - hidden on Medieval II, one of the five visible attributes in Rome. |
| `mining` | `int`<br />read/write | Mining bonus. |
| `movementPointsBonus` | `int`<br />read/write | Movement point bonus. |
| `nameFaction` | `int`<br />read/write | Which faction's name list this character's names come from. Medieval II only. |
| `navalCommand` | `int`<br />read/write | Naval command. |
| `negotiation` | `int`<br />read/write | Negotiation. Rome only. |
| `nightBattle` | `int`<br />read/write | Night battle bonus. |
| `originalFaction` | `int`<br />read/write | The faction that created this character - the sub-faction names, models and portraits are drawn from. |
| `parent` | `CharacterRecord`<br />read/write | The character's father. Writing re-parents through the engine so the father's children list follows. |
| `personalSecurity` | `int`<br />read/write | Personal security. |
| `piety` | `int`<br />read/write | Piety. Medieval II only. |
| `popularStanding` | `int`<br />read/write | Popular standing. Rome only. |
| `portraitIndex` | `int`<br />read/write | Which slot of the portrait pool this character holds, or -1. |
| `portraitPath` | `string`<br />read/write | The large portrait texture path. |
| `publicSecurity` | `int`<br />read/write | Public security. |
| `purity` | `int`<br />read/write | Purity. Medieval II only. |
| `sabotage` | `int`<br />read/write | Sabotage skill. Medieval II only. |
| `senateStanding` | `int`<br />read/write | Senate standing. Rome only. |
| `shortName` | `string`<br />read/write | The internal first name. Writing it re-spells the whole name through the engine so the display name and all three labels stay consistent. |
| `siegeAttack` | `int`<br />read/write | Siege attack bonus. |
| `siegeDefence` | `int`<br />read/write | Siege defence bonus. |
| `siegeEngineering` | `int`<br />read/write | Siege engineering. |
| `slaveTrading` | `int`<br />read/write | Slave trading. Rome only. |
| `spouse` | `CharacterRecord`<br />read/write | The character's spouse. Writing marries the two properly - surname change, log entry and the cross-faction diplomatic marriage on Medieval II. Refused when either is already married. |
| `squalor` | `int`<br />read/write | Squalor modifier. |
| `status` | `int`<br />read/write | The four status bits as one number: 1 leader, 2 heir, 4 was-leader, 8 off-map (Medieval II only). Writing goes through the engine's setters, which also regenerate the displayed title. |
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
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `violence` | `int`<br />read/write | Violence. Medieval II only. |
| `wasLeader` | `bool`<br />read/write | Whether the character was ever the faction leader. |
| `wasMarriageAlliance` | `bool`<br />read/write | Whether this marriage created a diplomatic alliance. Medieval II only. |

## Methods

### acquireAncillary

```
CharacterRecord.acquireAncillary(ancillaryName: string, noDuplicate: bool) -> bool
```

The same engine call as `addAncillary`, with an optional duplicate check.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillaryName` | `string` |  |
| `noDuplicate` | `bool` |  |

**Returns** `bool`

### addAncillary

```
CharacterRecord.addAncillary(ancillaryName: string) -> bool
```

Give the character an ancillary by name. Applies the attribute effects, enforces the unique-per-game rule and fires the acquired trigger.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillaryName` | `string` |  |

**Returns** `bool`

### addTrait

```
CharacterRecord.addTrait(traitName: string, level: int) -> bool
```

Give the character a trait at a level. Case sensitive. A level above the trait's maximum is clamped; an existing instance is removed first, attribute effects included, and the anti-trait rules run.

| Parameter | Type | Description |
| --- | --- | --- |
| `traitName` | `string` |  |
| `level` | `int` |  |

**Returns** `bool` — false for an unknown trait name, or when the character did not end up with the trait (cannot hold traits, or an anti-trait cancelled it).

### addTraitPoints

```
CharacterRecord.addTraitPoints(traitName: string, points: int) -> bool
```

Add trait points, crossing level thresholds and running the anti-trait drain exactly as an event trigger would.

| Parameter | Type | Description |
| --- | --- | --- |
| `traitName` | `string` |  |
| `points` | `int` | may be negative. |

**Returns** `bool`

### birthChild

```
CharacterRecord.birthChild(name: string, lastName: string, age: int, isMale: bool, isAlive: bool) -> CharacterRecord?
```

Give this character a child. He must be male, married and below the children cap.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | "random_name" or "" draws one. |
| `lastName` | `string` | empty takes the father's surname. |
| `age` | `int` |  |
| `isMale` | `bool` |  |
| `isAlive` | `bool` |  |

**Returns** `CharacterRecord?` — the child, or null when a check refused.

### child

```
CharacterRecord.child(index: int) -> CharacterRecord?
```

One child by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. childCount-1. |

**Returns** `CharacterRecord?`

### children

```
CharacterRecord.children() -> array
```

Every child, as an array. Empty for a woman.

**Returns** `array` — of CharacterRecord.

### combatVsFaction

```
CharacterRecord.combatVsFaction() -> array
```

The character's combat bonus against each faction, as an array indexed by faction id. Medieval II only; grows past faction 31.

**Returns** `array` — of int.

### combatVsReligion

```
CharacterRecord.combatVsReligion() -> array
```

The character's combat bonus against each religion, as an array indexed by religion id. Medieval II only - empty in Rome, which has a per-culture axis instead.

**Returns** `array` — of int.

### createMarriageCandidate

```
CharacterRecord.createMarriageCandidate() -> CharacterRecord?
```

Create a marriage candidate of the opposite sex, aged inside the campaign database's marriage window - a wife for a son, a husband for a daughter. Rome can only do the husband direction.

**Returns** `CharacterRecord?`

### ensureLabel

```
CharacterRecord.ensureLabel() -> string
```

Return the label, inventing an unused one and assigning it when there is none. Medieval II only.

**Returns** `string` — the label, or "" in Rome.

### firstTrait

```
CharacterRecord.firstTrait() -> Trait?
```

The head of the trait list; walk it with `.next`.

**Returns** `Trait?` — null when there are none.

### getAncillary

```
CharacterRecord.getAncillary(index: int) -> Ancillary?
```

One held ancillary by index, 0-based. What comes back is the database entry, shared by every holder.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. ancillaryCount-1. |

**Returns** `Ancillary?`

### getTrait

```
CharacterRecord.getTrait(index: int) -> Trait?
```

One trait by list position, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. traitCount-1. |

**Returns** `Trait?`

### hasAncillary

```
CharacterRecord.hasAncillary(ancillaryName: string) -> bool
```

Whether the character holds a named ancillary.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillaryName` | `string` |  |

**Returns** `bool`

### hasAncillaryType

```
CharacterRecord.hasAncillaryType(ancillaryType: string) -> bool
```

Whether the character holds any ancillary of a type. Medieval II only - Rome's ancillary records have no type field.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillaryType` | `string` |  |

**Returns** `bool`

### isHeir

```
CharacterRecord.isHeir() -> bool
```

Whether this is the faction heir.

**Returns** `bool`

### isLeader

```
CharacterRecord.isLeader() -> bool
```

Whether this is the faction leader.

**Returns** `bool`

### isOffMap

```
CharacterRecord.isOffMap() -> bool
```

Whether this character is off the map. Medieval II only.

**Returns** `bool`

### isValid

```
CharacterRecord.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### marryWife

```
CharacterRecord.marryWife(name: string, age: int) -> CharacterRecord?
```

Create a wife for this character and marry her to him.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | "random_name" or "". |
| `age` | `int` |  |

**Returns** `CharacterRecord?`

### randomiseName

```
CharacterRecord.randomiseName(nameFactionId: int) -> bool
```

Draw a fresh first name and surname from a faction's list and re-spell the character.

| Parameter | Type | Description |
| --- | --- | --- |
| `nameFactionId` | `int` |  |

**Returns** `bool`

### randomisePortrait

```
CharacterRecord.randomisePortrait(cultureId: int, religionId: int) -> bool
```

Re-roll the portrait out of the engine's pool. The culture and religion arguments are accepted and ignored - the allocator keys on the record's own faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureId` | `int` | ignored. |
| `religionId` | `int` | ignored. |

**Returns** `bool`

### removeAncillary

```
CharacterRecord.removeAncillary(ancillary: Ancillary) -> bool
```

Take an ancillary away, undoing its effects.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillary` | `Ancillary` |  |

**Returns** `bool`

### removeEpithet

```
CharacterRecord.removeEpithet() -> bool
```

Drop the epithet and rebuild the display name without it.

**Returns** `bool`

### removeTrait

```
CharacterRecord.removeTrait(traitName: string) -> bool
```

Take a trait away, undoing its attribute effects.

| Parameter | Type | Description |
| --- | --- | --- |
| `traitName` | `string` |  |

**Returns** `bool`

### setAsHeir

```
CharacterRecord.setAsHeir(onlyHeir: bool) -> bool
```

Make this character the faction heir. The engine has one heir slot, so the argument is accepted and ignored.

| Parameter | Type | Description |
| --- | --- | --- |
| `onlyHeir` | `bool` | accepted and ignored. |

**Returns** `bool`

### setPortrait

```
CharacterRecord.setPortrait(path: string) -> bool
```

Point both portrait textures at one path.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | relative to the mod folder. |

**Returns** `bool`

### traitLevel

```
CharacterRecord.traitLevel(traitName: string) -> int
```

The level of a trait the character holds.

| Parameter | Type | Description |
| --- | --- | --- |
| `traitName` | `string` |  |

**Returns** `int` — 0 when it does not have it.

### transferAncillary

```
CharacterRecord.transferAncillary(ancillary: Ancillary, to: CharacterRecord) -> bool
```

Move a held ancillary to another character, its effects with it, through the engine's own transfer: both must be alive on the map and the same kind of character, the receiver must be able to take it, and in Medieval II the ancillary must be transferable. No faction or position rule.

| Parameter | Type | Description |
| --- | --- | --- |
| `ancillary` | `Ancillary` | One this character holds, from `getAncillary`. |
| `to` | `CharacterRecord` | The character receiving it. |

**Returns** `bool` — False when the transfer was refused.
