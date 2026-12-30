---
title: "phalanxOptions"
description: "The phalanx knobs."
slug: modders/scripting/reference/lua/phalanxoptions
titleCaseHeadings: false
---

The phalanx knobs. EOP carries these for its own reimplementation of the pike formation; this engine has that behaviour already, so these five drive its own spear-point code. Not saved - re-apply them on load.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `braceRanks` | `int`<br />read/write | How many ranks deep the pikes come down and grow spear points. Default 5. Rome derives its depth from the weapon instead (5 long pike / 2 short / 3 spear, 7 in schiltrom) and ignores this. |
| `drawDebugInfo` | `bool`<br />read/write | Draw a sphere at every live spear point. Default false. Medieval only - Rome does not draw spear points. |
| `enableEnhancedTargeting` | `bool`<br />read/write | Lower the pikes on the approach - the moment an attack is ordered, and whenever an enemy is within `readyDist` - instead of only once the unit is already fighting or braced. Default true. Medieval only. |
| `maxSoldiersSecondary` | `int`<br />read/write | How many enemies a pikeman will hold the pike against before drawing his sidearm. ⚠ Default -1, meaning he always draws it the moment melee starts, which is what this engine has always done. EOP defaults this to 2, so set it to 2 if you want a mod written for EOP to fight the way it did there. |
| `readyDist` | `float`<br />read/write | Metres to the nearest visible enemy within which a phalanx counts as ready and levels its pikes. Default 60. |
