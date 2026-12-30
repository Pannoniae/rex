---
title: "Enum.DiplomaticRelation"
description: "Diplomatic relation kinds, as campaign:checkDipStance and campaign:setDipStance take them."
slug: modders/scripting/reference/squirrel/enum-diplomaticrelation
titleCaseHeadings: false
---

Diplomatic relation kinds, as `campaign:checkDipStance` and `campaign:setDipStance` take them. These are relation FLAGS, not the 0-600 attitude scale the engine calls DIPLOMATIC_STANCE.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `alliance` | `int`<br />constant | The two factions are allied. |
| `peace` | `int`<br />constant | The two factions are at peace. |
| `suzerain` | `int`<br />constant | One faction is the other's suzerain (protectorate relationship). |
| `trade` | `int`<br />constant | The two factions have trade rights. Does not report trade rights that were set up at game start. |
| `war` | `int`<br />constant | The two factions are at war. |
