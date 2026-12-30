---
title: "Enum.CharacterAttribute"
description: "Every attribute a character record carries, main and hidden."
slug: modders/scripting/reference/squirrel/enum-characterattribute
titleCaseHeadings: false
---

Every attribute a character record carries, main and hidden. Several names are block markers that share a value with the first or last member of their block.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ambush` | `int`<br />constant | Bonus to setting up and springing ambushes. |
| `artilleryCommand` | `int`<br />constant | Command bonus with artillery. |
| `assassination` | `int`<br />constant | Assassination skill. |
| `attack` | `int`<br />constant | Attack bonus in battle. |
| `attributeNum` | `int`<br />constant | One past the last attribute - the count, not an attribute. Our engine appends further slots here for factions past 32 and religions past 10. |
| `authority` | `int`<br />constant | Authority: the faction leader's hold over his generals. |
| `battleSurgery` | `int`<br />constant | Chance of wounded men from the character's army surviving the battle. |
| `bodyguardSize` | `int`<br />constant | Bonus to the size of the character's bodyguard unit. |
| `bodyguardValour` | `int`<br />constant | Experience bonus for the character's bodyguard unit. |
| `boldness` | `int`<br />constant | Boldness: how readily a general commits to a fight. |
| `bribery` | `int`<br />constant | Bonus to bribing enemy forces. |
| `briberyResistance` | `int`<br />constant | Resistance to being bribed. |
| `cavalryCommand` | `int`<br />constant | Command bonus with cavalry. |
| `charm` | `int`<br />constant | Charm: a princess's core skill. |
| `chivalry` | `int`<br />constant | Chivalry, signed: negative is dread, positive is chivalry. |
| `combatVFaction0` | `int`<br />constant | Combat bonus against faction 0. |
| `combatVFaction1` | `int`<br />constant | Combat bonus against faction 1. |
| `combatVFaction10` | `int`<br />constant | Combat bonus against faction 10. |
| `combatVFaction11` | `int`<br />constant | Combat bonus against faction 11. |
| `combatVFaction12` | `int`<br />constant | Combat bonus against faction 12. |
| `combatVFaction13` | `int`<br />constant | Combat bonus against faction 13. |
| `combatVFaction14` | `int`<br />constant | Combat bonus against faction 14. |
| `combatVFaction15` | `int`<br />constant | Combat bonus against faction 15. |
| `combatVFaction16` | `int`<br />constant | Combat bonus against faction 16. |
| `combatVFaction17` | `int`<br />constant | Combat bonus against faction 17. |
| `combatVFaction18` | `int`<br />constant | Combat bonus against faction 18. |
| `combatVFaction19` | `int`<br />constant | Combat bonus against faction 19. |
| `combatVFaction2` | `int`<br />constant | Combat bonus against faction 2. |
| `combatVFaction20` | `int`<br />constant | Combat bonus against faction 20. |
| `combatVFaction21` | `int`<br />constant | Combat bonus against faction 21. |
| `combatVFaction22` | `int`<br />constant | Combat bonus against faction 22. |
| `combatVFaction23` | `int`<br />constant | Combat bonus against faction 23. |
| `combatVFaction24` | `int`<br />constant | Combat bonus against faction 24. |
| `combatVFaction25` | `int`<br />constant | Combat bonus against faction 25. |
| `combatVFaction26` | `int`<br />constant | Combat bonus against faction 26. |
| `combatVFaction27` | `int`<br />constant | Combat bonus against faction 27. |
| `combatVFaction28` | `int`<br />constant | Combat bonus against faction 28. |
| `combatVFaction29` | `int`<br />constant | Combat bonus against faction 29. |
| `combatVFaction3` | `int`<br />constant | Combat bonus against faction 3. |
| `combatVFaction30` | `int`<br />constant | Combat bonus against faction 30. |
| `combatVFaction31` | `int`<br />constant | Combat bonus against faction 31. |
| `combatVFaction4` | `int`<br />constant | Combat bonus against faction 4. |
| `combatVFaction5` | `int`<br />constant | Combat bonus against faction 5. |
| `combatVFaction6` | `int`<br />constant | Combat bonus against faction 6. |
| `combatVFaction7` | `int`<br />constant | Combat bonus against faction 7. |
| `combatVFaction8` | `int`<br />constant | Combat bonus against faction 8. |
| `combatVFaction9` | `int`<br />constant | Combat bonus against faction 9. |
| `combatVReligion0` | `int`<br />constant | Combat bonus against factions of religion 0. |
| `combatVReligion1` | `int`<br />constant | Combat bonus against factions of religion 1. |
| `combatVReligion2` | `int`<br />constant | Combat bonus against factions of religion 2. |
| `combatVReligion3` | `int`<br />constant | Combat bonus against factions of religion 3. |
| `combatVReligion4` | `int`<br />constant | Combat bonus against factions of religion 4. |
| `combatVReligion5` | `int`<br />constant | Combat bonus against factions of religion 5. |
| `combatVReligion6` | `int`<br />constant | Combat bonus against factions of religion 6. |
| `combatVReligion7` | `int`<br />constant | Combat bonus against factions of religion 7. |
| `combatVReligion8` | `int`<br />constant | Combat bonus against factions of religion 8. |
| `combatVReligion9` | `int`<br />constant | Combat bonus against factions of religion 9. |
| `command` | `int`<br />constant | Command: the general's battlefield leadership. |
| `construction` | `int`<br />constant | Discount on construction in the character's settlement. |
| `defence` | `int`<br />constant | Defence bonus in battle. |
| `disposition` | `int`<br />constant | Disposition: a witch's temperament. |
| `electability` | `int`<br />constant | Electability - papal elections. |
| `eligibility` | `int`<br />constant | Eligibility for promotion within the church. |
| `endFactionCombat` | `int`<br />constant | Marks the end of the per-faction combat bonus block; equal to combatVFaction31. |
| `endReligionCombat` | `int`<br />constant | Marks the end of the per-religion combat bonus block; equal to combatVReligion9. |
| `farming` | `int`<br />constant | Bonus to the region's farming. |
| `fertility` | `int`<br />constant | Fertility: the chance of children. |
| `finance` | `int`<br />constant | Finance: a merchant's core skill. |
| `footInTheDoor` | `int`<br />constant | Bonus to getting a diplomatic proposal heard. |
| `generosity` | `int`<br />constant | Generosity. |
| `gunpowderCommand` | `int`<br />constant | Command bonus with gunpowder units. |
| `health` | `int`<br />constant | Bonus to public health in the character's settlement. |
| `heresyImmunity` | `int`<br />constant | Immunity to heresy: 0 is none, anything above 0 is full immunity. |
| `hitPoints` | `int`<br />constant | Extra hit points for the character himself. |
| `infantryCommand` | `int`<br />constant | Command bonus with infantry. |
| `influence` | `int`<br />constant | Influence: weight in diplomacy and at home. |
| `law` | `int`<br />constant | Bonus to law in the character's settlement. |
| `level` | `int`<br />constant | Character level. Drives which model a priest or similar is shown with. |
| `lineOfSight` | `int`<br />constant | Bonus to how far the character can see on the campaign map. |
| `localPopularity` | `int`<br />constant | Public-order bonus in the character's settlement. |
| `looting` | `int`<br />constant | Bonus to what the character loots from a sacked settlement. |
| `loyalty` | `int`<br />constant | Loyalty to the faction leader. |
| `magic` | `int`<br />constant | Magic: a witch's core skill. |
| `management` | `int`<br />constant | Management: general governing competence. |
| `mining` | `int`<br />constant | Bonus to the region's mining income. |
| `movementPoints` | `int`<br />constant | Bonus to campaign-map movement points. |
| `navalCommand` | `int`<br />constant | Command bonus at sea. |
| `nightBattle` | `int`<br />constant | Bonus in night battles, and the ability to fight them. |
| `personalSecurity` | `int`<br />constant | Resistance to being assassinated. |
| `piety` | `int`<br />constant | Piety: a priest's core skill. |
| `publicSecurity` | `int`<br />constant | Bonus to catching enemy agents in the character's settlement. |
| `purity` | `int`<br />constant | Purity: a priest's resistance to corruption. |
| `sabotage` | `int`<br />constant | Sabotage skill. |
| `siegeAttack` | `int`<br />constant | Attack bonus when assaulting a settlement. |
| `siegeDefence` | `int`<br />constant | Defence bonus when defending a settlement. |
| `siegeEngineering` | `int`<br />constant | Bonus to building siege equipment. |
| `squalor` | `int`<br />constant | Modifier to squalor in the character's settlement. |
| `startFactionCombat` | `int`<br />constant | Marks the start of the per-faction combat bonus block; equal to combatVFaction0. |
| `startReligionCombat` | `int`<br />constant | Marks the start of the per-religion combat bonus block; equal to combatVReligion0. |
| `subterfuge` | `int`<br />constant | Subterfuge: the spy's and assassin's core skill. |
| `taxCollection` | `int`<br />constant | Bonus to the settlement's tax income. |
| `trading` | `int`<br />constant | Bonus to the settlement's trade income. |
| `trainingAgents` | `int`<br />constant | Discount on recruiting agents in the character's settlement. |
| `trainingAnimalUnits` | `int`<br />constant | Discount on recruiting animal units in the character's settlement. |
| `trainingUnits` | `int`<br />constant | Discount on recruiting units in the character's settlement. |
| `troopMorale` | `int`<br />constant | Morale bonus the general gives his troops. |
| `unorthodoxy` | `int`<br />constant | Unorthodoxy: how far a priest strays from doctrine. |
| `unrest` | `int`<br />constant | Modifier to unrest in the character's settlement. |
| `violence` | `int`<br />constant | Violence: an inquisitor's willingness to burn people. |
