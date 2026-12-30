---
title: "towerAttackStats"
description: "The weapon a tower or gatehouse level shoots with - EOP's towerStats.stats."
slug: modders/scripting/reference/lua/towerattackstats
titleCaseHeadings: false
---

The weapon a tower or gatehouse level shoots with - EOP's `towerStats.stats`. A read-only snapshot carrying the `attackStats` key names; it is NOT an `attackStats`, because that type is addressed by unit record and weapon slot and a descr_walls level is neither. Edit descr_walls to change these. Medieval II only; every key reads 0 or false in Rome.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ammo` | `int`<br />read-only | Missiles carried, 0-127. |
| `attack` | `int`<br />read-only | Attack value, 0-63. |
| `charge` | `int`<br />read-only | Charge bonus, 0-63. |
| `damageType` | `int`<br />read-only | DAMAGE_TYPE. |
| `hitDamage` | `int`<br />read-only | Hit points removed per landed hit. |
| `isAP` | `bool`<br />read-only | Armour-piercing: halves the target's armour. |
| `isArea` | `bool`<br />read-only | Damages everything near the point of impact. |
| `isBodyLaunching` | `bool`<br />read-only | Launches the bodies it kills. |
| `isBodyTossing` | `bool`<br />read-only | Medieval II only. Launches infantry upward and away on a landed hit, whether it survives or dies. |
| `isBP` | `bool`<br />read-only | Body-piercing: punches through the man it hits. |
| `isFire` | `bool`<br />read-only | Incendiary: sets fires and frightens horses. |
| `isLightSpear` | `bool`<br />read-only | Half the charge bonus against cavalry. |
| `isLongPike` | `bool`<br />read-only | Long pike reach. |
| `isMissile` | `bool`<br />read-only | A ranged weapon. |
| `isPrec` | `bool`<br />read-only | Precursor: thrown once, just before contact. |
| `isShortPike` | `bool`<br />read-only | Short pike reach. |
| `isSpear` | `bool`<br />read-only | Full charge bonus against cavalry. |
| `isSpearBonus10` | `bool`<br />read-only | The anti-cavalry bonus is exactly 10. |
| `isSpearBonus12` | `bool`<br />read-only | The anti-cavalry bonus is exactly 12. |
| `isSpearBonus4` | `bool`<br />read-only | The anti-cavalry bonus is exactly 4. |
| `isSpearBonus6` | `bool`<br />read-only | The anti-cavalry bonus is exactly 6. |
| `isSpearBonus8` | `bool`<br />read-only | The anti-cavalry bonus is exactly 8. |
| `isThrown` | `bool`<br />read-only | Thrown rather than shot. |
| `isValid` | `bool`<br />read-only | The slot is in use at all. |
| `meleeAreaRadius` | `float`<br />read-only | Melee splash radius in metres; 0 for none. |
| `minAttackDelayPri` | `int`<br />read-only | Attack recovery in AI ticks. |
| `projectileName` | `string?`<br />read-only | The descr_projectile record this level fires, or nil for a slot that fires nothing. A name rather than a `projectileStruct`: that reference is keyed by unit record and weapon slot. |
| `range` | `int`<br />read-only | Maximum range in metres. |
| `rangeSquared` | `float`<br />read-only | `range` squared, computed on read - the engine stores no square. |
| `soundType` | `int`<br />read-only | Which impact-sound set it uses. |
| `spearBonus` | `int`<br />read-only | The anti-cavalry bonus as the single 0-12 number it is; the five isSpearBonusN keys are views on this. |
| `techType` | `int`<br />read-only | The weapon technology tier. |
| `weaponFX` | `string`<br />read-only | Name of the muzzle / release effect. |
| `weaponType` | `int`<br />read-only | WEAPON_TYPE. |
