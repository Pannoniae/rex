---
title: "attackStats"
description: "One weapon on a unit type: its attack value, its charge, its ammunition and the flags that decide how the battle resolver treats it."
slug: modders/scripting/reference/lua/attackstats
titleCaseHeadings: false
---

One weapon on a unit type: its attack value, its charge, its ammunition and the flags that decide how the battle resolver treats it.

Obtained from an `eduEntry` (`primaryStats`, `secondaryStats`, `mountStats`, ...). A write goes to the record AND to the staged slot the loader routes from, so it survives the recalculation the write itself triggers.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ammo` | `int`<br />read/write | Missiles carried per man, 0-127. |
| `attack` | `int`<br />read/write | The weapon's attack value, 0-63. |
| `charge` | `int`<br />read/write | The weapon's charge bonus, 0-63. |
| `damageType` | `int`<br />read/write | DAMAGE_TYPE: which damage table the resolver uses. |
| `hitDamage` | `int`<br />read/write | Hit points removed per landed hit (the hp_damage_N attribute). |
| `isAP` | `bool`<br />read/write | Armour-piercing: halves the target's armour. |
| `isArea` | `bool`<br />read/write | Area weapon: damages everything near the point of impact. |
| `isBodyLaunching` | `bool`<br />read/write | Launches the bodies it kills. |
| `isBodyTossing` | `bool?`<br />read/write | Medieval II only. Launches infantry upward and away on a landed hit, whether it survives or dies. |
| `isBP` | `bool`<br />read/write | Body-piercing: a missile that punches through the man it hits. |
| `isFire` | `bool`<br />read/write | Incendiary: sets fires and frightens horses. |
| `isLightSpear` | `bool`<br />read/write | A light spear: half the charge bonus against cavalry. |
| `isLongPike` | `bool`<br />read/write | Long pike: full pike reach and the pike formation depth. |
| `isMissile` | `bool`<br />read/write | A ranged weapon. |
| `isPrec` | `bool`<br />read/write | A precursor weapon: thrown once, just before contact. |
| `isShieldPiercing` | `bool?`<br />read/write | Halves the target's shield. Rome only; nil in Medieval II, whose weapon flags have no such bit. |
| `isShortPike` | `bool`<br />read/write | Short pike: the shorter of the two pike reaches. |
| `isSpear` | `bool`<br />read/write | A spear: full charge bonus against cavalry. |
| `isSpearBonus10` | `bool`<br />read/write | The anti-cavalry bonus is exactly 10. One 0-12 value is presented across five booleans, so at most one of them is ever true and setting this one clears the others. `spearBonus` is the same value as a number. |
| `isSpearBonus12` | `bool`<br />read/write | The anti-cavalry bonus is exactly 12. One 0-12 value is presented across five booleans, so at most one of them is ever true and setting this one clears the others. `spearBonus` is the same value as a number. |
| `isSpearBonus4` | `bool`<br />read/write | The anti-cavalry bonus is exactly 4. One 0-12 value is presented across five booleans, so at most one of them is ever true and setting this one clears the others. `spearBonus` is the same value as a number. |
| `isSpearBonus6` | `bool`<br />read/write | The anti-cavalry bonus is exactly 6. One 0-12 value is presented across five booleans, so at most one of them is ever true and setting this one clears the others. `spearBonus` is the same value as a number. |
| `isSpearBonus8` | `bool`<br />read/write | The anti-cavalry bonus is exactly 8. One 0-12 value is presented across five booleans, so at most one of them is ever true and setting this one clears the others. `spearBonus` is the same value as a number. |
| `isThrown` | `bool`<br />read/write | The missile is thrown rather than shot. |
| `isValid` | `bool`<br />read/write | This weapon slot is in use at all. |
| `meleeAreaRadius` | `float`<br />read/write | Melee splash radius in metres (the melee_area attribute); 0 for no splash. |
| `minAttackDelayPri` | `int`<br />read/write | Attack recovery in AI ticks between swings or volleys. |
| `projectile` | `projectileStruct?`<br />read-only | The projectile this weapon fires, or nil for a melee weapon. Read-only: assigning one means pointing at another descr_projectile record, and a script has no way to name one that is not already somebody's weapon. Use `setProjectileFrom` when you have a slot to copy. |
| `range` | `int`<br />read/write | Maximum range in metres. 0 to 1023 (0 to 511 on Rome, where the field is 9 bits; 0 is the melee default); the projectile's own range clamps it further at load. Writing it also pulls the minimum range down with it when it would otherwise end up above the maximum. |
| `rangeSquared` | `float`<br />read/write | `range` squared. Nothing stores it - the read computes it - so the only thing a write can mean is "set the range to the square root of this", which is what it does. ⚠ Ranges are whole metres, so the write ROUNDS and this does not read back exactly what you wrote. Set `range` when the exact figure matters. |
| `soundType` | `int`<br />read/write | Which impact-sound set the weapon uses. |
| `spearBonus` | `int`<br />read/write | The anti-cavalry bonus as the single 0-12 number it actually is; the five isSpearBonusN booleans are views on this. |
| `techType` | `int`<br />read/write | The weapon technology tier the armoury upgrades operate on. |
| `weaponFX` | `string?`<br />read/write | Name of the muzzle / release effect. Medieval II only; nil in Rome. |
| `weaponType` | `int`<br />read/write | WEAPON_TYPE: melee, thrown, missile, siege engine, ... |

## Methods

### setProjectileFrom

```
attackStats:setProjectileFrom(source: attackStats) -> bool
```

Point this weapon at the projectile another weapon slot fires.

| Parameter | Type | Description |
| --- | --- | --- |
| `source` | `attackStats` | The slot whose projectile to copy. |

**Returns** `bool` — False when either slot is invalid or the source has no projectile.
