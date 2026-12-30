---
title: "M2TW"
description: "The root object, with five read-only fields: M2TW.campaign, .battle, .stratMap, .selectionInfo and .uiCardManager."
slug: modders/scripting/reference/lua/m2tw
titleCaseHeadings: false
---

The root object, with five read-only fields: `M2TW.campaign`, `.battle`, `.stratMap`, `.selectionInfo` and `.uiCardManager`. Each is documented under its own type. Any other name reads nil and warns once.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `battle` | `battleStruct`<br />read-only | The battle singleton. The object itself is never nil, and while a game is open its members always read a value: the defaults before the first battle, the last battle's record after one. Test `inBattle` for a running battle. |
| `campaign` | `campaignStruct`<br />read-only | The campaign singleton. Never nil; ask `isLoaded` whether a campaign is actually open. |
| `selectionInfo` | `selectionInfo`<br />read-only | The current selection, split into the player's own and everybody else's. Always present. |
| `stratMap` | `stratMap`<br />constant | The strategy map singleton. `M2TW.stratMap.getRegion(0)`, `M2TW.stratMap:getTile(x, y)`. |
| `uiCardManager` | `uiCardManager`<br />read-only | The card manager - the current selection and the unit cards. Always present, in battle and on the campaign map. |
