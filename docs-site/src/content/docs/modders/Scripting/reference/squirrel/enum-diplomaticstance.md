---
title: "Enum.DiplomaticStance"
description: "The 0-600 attitude ladder the AI keeps toward another faction, and the word the strat tooltips put in brackets after a settlement or army name."
slug: modders/scripting/reference/squirrel/enum-diplomaticstance
titleCaseHeadings: false
---

The 0-600 attitude ladder the AI keeps toward another faction, and the word the strat tooltips put in brackets after a settlement or army name. Distinct from DiplomaticRelation, which is the formal treaty state.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `allied` | `int`<br />constant | The AI treats the faction as an ally. |
| `atWar` | `int`<br />constant | At war. |
| `hostile` | `int`<br />constant | Aggressive; the AI sends a warning at this level. |
| `neutral` | `int`<br />constant | Indifferent. |
| `suspicious` | `int`<br />constant | Wary; the AI sends a warning at this level. |
