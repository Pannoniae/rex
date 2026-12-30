---
title: "defenseStats"
description: "One defence block on a unit type: armour, parry skill and shield."
slug: modders/scripting/reference/lua/defensestats
titleCaseHeadings: false
---

One defence block on a unit type: armour, parry skill and shield.

Obtained from an `eduEntry` (`primaryDefenseStats`, `mountDefenseStats`, ...).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `armour` | `int`<br />read/write | Armour value, 0-63. Armoury upgrades add to this at recruitment time. |
| `armourMaterial` | `int`<br />read/write | The armour SOUND category, despite the name - it picks the impact sample set, not a damage material. |
| `defense` | `int`<br />read/write | Parry / defence skill, 0-63. |
| `isValid` | `bool`<br />read/write | This defence block is in use at all. |
| `shield` | `int`<br />read/write | Shield value, 0-31. Applies only to attacks from the front and the left. |
