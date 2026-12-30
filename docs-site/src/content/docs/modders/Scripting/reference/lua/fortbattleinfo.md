---
title: "fortBattleInfo"
description: "The fort in a battle."
slug: modders/scripting/reference/lua/fortbattleinfo
titleCaseHeadings: false
---

The fort in a battle. Read-only snapshot with six keys; the three object keys are live references.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `creatorFactionID` | `int`<br />read-only | Id of the faction that built it. |
| `faction` | `factionStruct?`<br />read-only | The faction holding it. |
| `fort` | `fortStruct?`<br />read-only | The strategy-map fort being fought over. |
| `fortFortificationLevel` | `int`<br />read-only | The fort's wall tier. |
| `garrison` | `armyStruct?`<br />read-only | The garrison army, or nil. |
| `ownerFactionID` | `int`<br />read-only | Id of the faction holding it. |
