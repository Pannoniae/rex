---
title: "gameDataAll"
description: "The older root object."
slug: modders/scripting/reference/lua/gamedataall
titleCaseHeadings: false
---

The older root object. `gameDataAll.get()` returns this same table; `.campaignStruct`, `.battleStruct`, `.stratMap`, `.uiCardManager` and `.selectionInfo` are the objects `M2TW.campaign`, `M2TW.battle`, `M2TW.stratMap`, `M2TW.uiCardManager` and `M2TW.selectionInfo` - the same objects, not copies. Kept for compatibility with scripts written against older versions.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `battleStruct` | `battleStruct`<br />read-only | The same object as `M2TW.battle`. |
| `campaignStruct` | `campaignStruct`<br />read-only | The same object as `M2TW.campaign`. |
| `selectionInfo` | `selectionInfo`<br />read-only | The same object as `M2TW.selectionInfo`. |
| `stratMap` | `stratMap`<br />read-only | The same object as `M2TW.stratMap`. |
| `uiCardManager` | `uiCardManager`<br />read-only | The same object as `M2TW.uiCardManager`. |

## Functions

### get

```
gameDataAll.get() -> gameDataAll
```

The game-data object. It is this very table, so `gameDataAll.get().stratMap` and `gameDataAll.stratMap` are the same read.

**Returns** `gameDataAll` — This table.
