---
title: "Enum.UiContext"
description: "Which UI surface is live, as BIT values for UI.context()."
slug: modders/scripting/reference/squirrel/enum-uicontext
titleCaseHeadings: false
---

Which UI surface is live, as BIT values for UI.context(). One single-stage bit is set at a time; the composite members are ors of those, so a gate can accept a group with one & and not have to change when a stage is added.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `battleAny` | `int`<br />constant | Every battle stage, prebattle and results scroll included. |
| `battleConflict` | `int`<br />constant | The battle proper - the only stage where everything is live. |
| `battleDeploy` | `int`<br />constant | Deployment: the battlefield is built, the fighting has not started. |
| `battleEnded` | `int`<br />constant | The end phase. Units are still live; the campaign is not back. |
| `battleLive` | `int`<br />constant | battleDeploy \| battleConflict - the battlefield is real. |
| `battleReplay` | `int`<br />constant | A saved battle replaying itself; the engine's own replay UI owns the screen. |
| `campaign` | `int`<br />constant | Campaign map, the player's own turn. |
| `campaignInit` | `int`<br />constant | The strat UI exists but the world has not finished its first call. |
| `campaignLive` | `int`<br />constant | campaign \| campaignOtherTurn - the map is up and drawable. |
| `campaignOtherTurn` | `int`<br />constant | Campaign map during someone else's turn - drawn, but no input. |
| `loading` | `int`<br />constant | A loading bar is up. Nothing is safe to read or draw over. |
| `menu` | `int`<br />constant | No live game surface: frontend, or between handlers. |
| `noGame` | `int`<br />constant | menu \| loading \| transition - nothing to draw over. |
| `postBattleScroll` | `int`<br />constant | The results scroll, after the battle has finished. |
| `prebattle` | `int`<br />constant | The prebattle scroll. A battle is SET UP but has no soldiers yet. |
| `transition` | `int`<br />constant | The cross-fade between two handlers. |
