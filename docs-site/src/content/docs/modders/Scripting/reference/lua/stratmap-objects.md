---
title: "stratmap.objects"
description: "Extra models and custom battle maps on the campaign map."
slug: modders/scripting/reference/lua/stratmap-objects
titleCaseHeadings: false
---

Extra models and custom battle maps on the campaign map. `stratMap` carries the same rows under the same names.

## Functions

### addCharacterCas

```
stratmap.objects.addCharacterCas(skeletonName: string, casPath: string, shadowCasPath: string, typeName: string, texturePath: string, scale: float) -> bool
```

Register a campaign-map character model - a general, an agent - under a name that descr_character.txt or `character:setCharacterModel` can then use. Note the argument order: the skeleton comes first and the name it is registered under is the fourth.

| Parameter | Type | Description |
| --- | --- | --- |
| `skeletonName` | `string` | Strat animation set, e.g. "strat_named_with_army". |
| `casPath` | `string` | Path to the model .cas. |
| `shadowCasPath` | `string` | Path to the shadow .cas. |
| `typeName` | `string` | The name to register the model under. |
| `texturePath` | `string` | Path to the .tga. |
| `scale` | `float` | Model scale; must be positive. |

**Returns** `bool` — True when everything loaded and the name was free.

### addModelToGame

```
stratmap.objects.addModelToGame(path: string, modelId: int, isSettlement: bool?) -> bool
```

**Deprecated.** M2TWEOP.addModelToGame

Historical home of `M2TWEOP.addModelToGame` (M2TWEOP 2.1.beta.35 - 3.3.1; dropped from this table in da200c24, 2024-06-21). The same call.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Path from the mod folder, e.g. "data/models_strat/x.CAS". |
| `modelId` | `int` | The number to use it by later. |
| `isSettlement` | `bool?` | Optional, default false. |

**Returns** `bool` — True when the id was registered.

### replaceTile

```
stratmap.objects.replaceTile(tileLabel: string, x: int, y: int, fileName: string, weather: string, dayTime: string) -> bool
```

Point a strategy tile at a different custom battle map - the runtime equivalent of a line in custom_tiles_db.txt, and it wins over one. The filename is relative to the campaign's `custom_tiles` folder.

The override is not saved, so re-apply it after loading. Rome's custom tiles carry only the map file, so `weather` and `dayTime` are ignored there.

| Parameter | Type | Description |
| --- | --- | --- |
| `tileLabel` | `string` | A name for the entry; must not be empty. |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |
| `fileName` | `string` | Battle map file, e.g. "hornburg_amb.wfc". |
| `weather` | `string` | Weather pattern name, e.g. "clear". |
| `dayTime` | `string` | sunrise, morning, midday, afternoon, sunset or night. |

**Returns** `bool` — True when the tile and the filename are both valid.

### setModel

```
stratmap.objects.setModel(xCoord: int, yCoord: int, modelId: int, modelId2: int?) -> bool
```

The same function as `M2TWEOP.setModel`.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` | Tile x. |
| `yCoord` | `int` | Tile y. |
| `modelId` | `int` | Settlement / fort / port / watchtower / resource model. |
| `modelId2` | `int?` | Fort wall or port dock model. |

**Returns** `bool` — True when the tile and the model id are both valid.

### startDrawModelAt

```
stratmap.objects.startDrawModelAt(modelId: int, x: int, y: int, sizeMultiplier: float) -> bool
```

Draw a model registered with `M2TWEOP.addModelToGame` at a tile, with nothing behind it - no object, no selection, no fog of war. Calling it again with the same id at another tile draws it in both places; use `stopDrawModel` to take them all down.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelId` | `int` | The id given to M2TWEOP.addModelToGame. |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |
| `sizeMultiplier` | `float` | Uniform scale. 1.0 is the model's own size. |

**Returns** `bool` — True when the model id and the tile are both valid.

### stopDrawModel

```
stratmap.objects.stopDrawModel(modelId: int) -> bool
```

Take down every model drawn under this id, at every tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelId` | `int` | The id given to startDrawModelAt. |

**Returns** `bool` — True when something was being drawn under that id.
