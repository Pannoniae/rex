---
title: "Enum.StringTable"
description: "Localisation tables, for scripting.textTable / scripting.setTextTable."
slug: modders/scripting/reference/squirrel/enum-stringtable
titleCaseHeadings: false
---

Localisation tables, for scripting.textTable / scripting.setTextTable. House-only - EOP has no equivalent, so this publishes under the Squirrel Enum table and not as a Lua global. Which tables exist depends on the game; asking for one this game lacks reads empty.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `battle` | `int`<br />constant | battle.txt. |
| `battleEd` | `int`<br />constant | battle_ed.txt, the battle editor's table. |
| `buildings` | `int`<br />constant | export_buildings.txt: building names and descriptions, plus the generic_downgrade, generic_sidegrade and generic_convert action names. |
| `diplomacy` | `int`<br />constant | diplomacy.txt. |
| `diplomacySpeech` | `int`<br />constant | diplomacy_speech.txt. Medieval only; reads empty on Rome. |
| `expanded` | `int`<br />constant | expanded.txt (expanded_bi.txt on Rome) - the table game.text reads. |
| `frontend` | `int`<br />constant | The menu table (menu_english.txt). |
| `missions` | `int`<br />constant | missions.txt. Medieval only; reads empty on Rome. |
| `shared` | `int`<br />constant | shared.txt. |
| `strat` | `int`<br />constant | The strat-screen table - the one game.stratText reads. |
| `tooltips` | `int`<br />constant | tooltips.txt - the TMT_* keys the strat labels and scrolls read. |
