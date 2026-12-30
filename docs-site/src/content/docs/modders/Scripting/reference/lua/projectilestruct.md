---
title: "projectileStruct"
description: "The projectile an attack slot fires - one record from descr_projectile."
slug: modders/scripting/reference/lua/projectilestruct
titleCaseHeadings: false
---

The projectile an attack slot fires - one record from descr_projectile.

Reached through an `attackStats`, never on its own, and shared by every unit whose weapon names it: writing a field here changes it for all of them.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `accuracy` | `float`<br />read/write | Accuracy scaler against troops. 1.0 is the descr_projectile default. |
| `accuracyVsBuildings` | `float`<br />read/write | Accuracy scaler against buildings. |
| `accuracyVsTowers` | `float?`<br />read/write | Accuracy scaler against towers. Medieval II only - Rome's projectile record has no separate tower scaler, and reads nil there. |
| `affectedByRain` | `int`<br />read/write | Rain suppresses this projectile (gunpowder and fire arrows). |
| `bodyPiercing` | `bool?`<br />read/write | The projectile punches through a man and carries on. The real flag that `isBodyPiercing` was meant to be. Medieval II only; nil in Rome. |
| `damage` | `int`<br />read/write | descr_projectile's `damage`: the damage dealt to BUILDINGS, not to men. |
| `damageToTroops` | `int`<br />read/write | Hit points removed from a soldier the projectile lands on. |
| `fiery` | `int`<br />read/write | The projectile burns: sets things alight and frightens horses. |
| `isBodyPiercing` | `float`<br />read/write | ⚠ The name is a misnomer: this reads and writes the ACCURACY scaler, not a body-piercing flag. Kept for compatibility with scripts written against older versions, which are calibrated against it. Use `bodyPiercing` for the real flag. |
| `name` | `string`<br />read-only | The projectile's descr_projectile name. Read-only: the name is the key the projectile database and every other unit's weapon resolve through, so moving it would unhook them. |
