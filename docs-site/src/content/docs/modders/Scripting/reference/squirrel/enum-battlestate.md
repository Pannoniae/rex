---
title: "Enum.BattleState"
description: "Which phase of a battle is running."
slug: modders/scripting/reference/squirrel/enum-battlestate
titleCaseHeadings: false
---

Which phase of a battle is running.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `conflict` | `int`<br />constant | The battle itself. |
| `delay` | `int`<br />constant | A hold before deployment starts. |
| `deployment` | `int`<br />constant | Deployment. |
| `deploymentPlayer2` | `int`<br />constant | The second player's deployment, in a hotseat or multiplayer battle. |
| `notInBattle` | `int`<br />constant | No battle is running. |
| `preBattle` | `int`<br />constant | Before the battle proper - the pre-battle scroll. |
| `pursuit` | `int`<br />constant | The pursuit phase after the scroll. |
| `victoryScroll` | `int`<br />constant | The post-battle scroll. |
