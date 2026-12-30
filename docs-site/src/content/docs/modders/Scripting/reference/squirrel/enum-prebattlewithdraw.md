---
title: "Enum.PrebattleWithdraw"
description: "Whether a stack may pull out of a campaign battle before it starts, for army.prebattleWithdraw."
slug: modders/scripting/reference/squirrel/enum-prebattlewithdraw
titleCaseHeadings: false
---

Whether a stack may pull out of a campaign battle before it starts, for army.prebattleWithdraw. Only the strategy-map decision: withdrawing from the battlefield once the battle runs is battleSideArmy.canWithdraw.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `allow` | `int`<br />constant | Withdraw past the engine's fleet, ambush and action-point refusals. Still refused under siege and with no tile to retreat to. The button lights up; the AI still decides by the odds. |
| `engine` | `int`<br />constant | The engine's own rules decide: no withdrawing a fleet, out of a successful ambush, from under siege, without action points or with nowhere to retreat to. |
| `prevent` | `int`<br />constant | Never withdraw. The prebattle Withdraw button greys out (Medieval's meet-enemy Flee is hidden), and the campaign AI stands and fights without weighing the odds. |
