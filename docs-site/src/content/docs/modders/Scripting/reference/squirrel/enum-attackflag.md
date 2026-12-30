---
title: "Enum.AttackFlag"
description: "One boolean property of a weapon slot, for unitType.attackFlag and setAttackFlag."
slug: modders/scripting/reference/squirrel/enum-attackflag
titleCaseHeadings: false
---

One boolean property of a weapon slot, for unitType.attackFlag and setAttackFlag.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `area` | `int`<br />constant | Damages everything near the point of impact. |
| `armourPiercing` | `int`<br />constant | Halves the target's armour. |
| `bodyLaunching` | `int`<br />constant | Launches the bodies it kills. |
| `bodyPiercing` | `int`<br />constant | A missile that punches through the man it hits. |
| `fire` | `int`<br />constant | Incendiary: sets fires and frightens horses. |
| `lightSpear` | `int`<br />constant | A light spear: half the charge bonus against cavalry. |
| `longPike` | `int`<br />constant | Long pike: full pike reach and the pike formation depth. |
| `missile` | `int`<br />constant | A ranged weapon. |
| `precursor` | `int`<br />constant | A precursor weapon: thrown once, just before contact. The engine counts a slot as ranged when it is missile OR precursor. |
| `shieldPiercing` | `int`<br />constant | Ignores the target's shield. Rome only - reads null on Medieval. |
| `shortPike` | `int`<br />constant | Short pike: the shorter of the two pike reaches. |
| `spear` | `int`<br />constant | A spear: full charge bonus against cavalry. |
| `thrown` | `int`<br />constant | The missile is thrown rather than shot. |
| `valid` | `int`<br />constant | The slot is in use at all - the engine's own is_valid bit, which its own stat display tests before it reads the engine, mount or animal block. |
