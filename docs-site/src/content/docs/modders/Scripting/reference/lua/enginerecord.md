---
title: "engineRecord"
description: "One row of descr_engines: a ram, a ladder, a siege tower, a catapult."
slug: modders/scripting/reference/lua/enginerecord
titleCaseHeadings: false
---

One row of descr_engines: a ram, a ladder, a siege tower, a catapult. Shared by every engine of that kind on the field and by the AI's planning, so it is read-only throughout.

Unlike everything else the battle serves, a record outlives the battle: it is what the engine files said, so a reference kept from one battle still reads in the next.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `armourIndex` | `int`<br />read-only | Its armour's index in the rules database. |
| `arrowGeneratorCount` | `int`<br />read-only | How many fixed arrow ports it has - a siege tower's shooting positions. |
| `attack` | `int`<br />read-only | The attack the engine itself makes: a ram's impact, a sap's dig. 0 for an engine that only carries men. |
| `attackInBattle` | `int`<br />read-only | The same number as `attack`, under the name a unit's combat statistics use for it. |
| `chargeBonus` | `int`<br />read-only | The extra attack it lands on the first contact. |
| `classID` | `int`<br />read-only | Which class of engine this is. The same number `siegeEngineStruct:getType()` reports. |
| `damageType` | `int`<br />read-only | What kind of damage it does. |
| `dockDistance` | `float`<br />read-only | How far short of the wall the crew stops to prepare the assault. |
| `flammable` | `bool`<br />read-only | Whether it can catch fire at all. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `height` | `float`<br />read-only | Total height, in metres. |
| `ignitionChance` | `float`<br />read-only | How readily it catches, once something sets about it. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isArmourPiercing` | `bool`<br />read-only | Whether it halves the armour of what it hits. |
| `isArtillery` | `bool`<br />read-only | Whether it shoots, as opposed to being pushed into something. |
| `isFire` | `bool`<br />read-only | Whether it sets fires and frightens horses. |
| `isMissileWeapon` | `bool`<br />read-only | Whether the engine's own attack is a ranged one. |
| `length` | `float`<br />read-only | Front to back, in metres. |
| `mass` | `float`<br />read-only | Its mass. What the pushing crew has to overcome. |
| `maxHealth` | `int`<br />read-only | The structural integrity a fresh engine of this kind starts with. |
| `missileRange` | `int`<br />read-only | An extra range limit on top of whatever it shoots, in metres. 0 for no limit of its own. |
| `mobDistance` | `float`<br />read-only | How far behind it the men who are not pushing wait. |
| `radius` | `float`<br />read-only | Its collision radius in metres. |
| `surfaceOccupants` | `int?`<br />read-only | How many men may stand on it. Medieval II only; nil in Rome. |
| `type` | `string`<br />read-only | The engine's name as written in descr_engines. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `variant` | `int`<br />read-only | Which variant of that class, for the classes that come in more than one shape. |
| `visualRadius` | `float?`<br />read-only | The radius used to decide whether it is on screen. Medieval II only; nil in Rome, which culls on `radius`. |
| `weaponIndex` | `int`<br />read-only | Its weapon's index in the rules database. |
| `weaponType` | `int`<br />read-only | Its weapon's type: melee, thrown, missile, siege. |
| `width` | `float`<br />read-only | Side to side, in metres. |

## Methods

### usesCulture

```
engineRecord:usesCulture(cultureID: int) -> bool
```

Whether one culture builds this engine.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureID` | `int` | a culture index. |

**Returns** `bool` — false for an out-of-range culture.
