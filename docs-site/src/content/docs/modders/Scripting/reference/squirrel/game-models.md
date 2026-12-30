---
title: "game.models"
description: "Extra .cas models on the campaign map, unit sprites and banner symbols."
slug: modders/scripting/reference/squirrel/game-models
titleCaseHeadings: false
---

Extra .cas models on the campaign map, unit sprites and banner symbols.

## Functions

### add

```
game.models.add(path: string, modelId: int, isSettlement: bool) -> bool
```

Register a .cas strategy-map model under a number of your choosing, for `setOnTile` and `drawAt` to use later. Registering the same number twice replaces it. The file is not read until something draws it, so this is safe before the map is up. `isSettlement` makes the model composite with alpha and be clickable, which is what a settlement needs.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Path from the mod folder. |
| `modelId` | `int` | The number to use it by later. |
| `isSettlement` | `bool` | True for anything standing in for a settlement. |

**Returns** `bool` — True when the id was registered.

### addBanner

```
game.models.addBanner(name: string, filePath: string, topLeftX: float, topLeftY: float, bottomRightX: float, bottomRightY: float) -> bool
```

Register a banner symbol - a rectangle of a .tga - under a name, for a rebel faction's `bannerSymbol` to name later. The four coordinates are fractions of the picture, 0 to 1. The two calls may come in either order: a symbol name is resolved when a standard is drawn, not when it is set.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The name to register it under. |
| `filePath` | `string` | Path to the tga, from the game folder. |
| `topLeftX` | `float` | Left edge, as a fraction of the width. |
| `topLeftY` | `float` | Top edge, as a fraction of the height. |
| `bottomRightX` | `float` | Right edge, as a fraction of the width. |
| `bottomRightY` | `float` | Bottom edge, as a fraction of the height. |

**Returns** `bool` — True when the texture loaded and the name was registered.

### addCharacter

```
game.models.addCharacter(skeletonName: string, casPath: string, shadowCasPath: string, typeName: string, texturePath: string, scale: float) -> bool
```

Register a campaign-map character model - a general, an agent - under a name that descr_character.txt or `character:setCharacterModel` can then use.

| Parameter | Type | Description |
| --- | --- | --- |
| `skeletonName` | `string` | Strat animation set, e.g. "strat_named_with_army". |
| `casPath` | `string` | Path to the model .cas. |
| `shadowCasPath` | `string` | Path to the shadow .cas. |
| `typeName` | `string` | The name to register the model under. |
| `texturePath` | `string` | Path to the .tga. |
| `scale` | `float` | Model scale; must be positive. |

**Returns** `bool` — True when everything loaded and the name was free.

### addLayerOnTile

```
game.models.addLayerOnTile(x: int, y: int, modelId: int) -> bool
```

Draw a registered model ON TOP of whatever stands on a tile - a settlement, a fort, a port's land part, a watchtower or a resource - with that object's position, height and turn. The object's own model (or `setOnTile`'s) still draws; layers are added after it, in the order they were added, so pieces combine at run time: a port building plus its scaffolding, a town plus a festival tent. Up to 8 layers per tile; adding one that is already there does nothing. Highlighted with the object; drawn only when the object is. A .cas with node keys plays its animation with `animated_script_models true`.

Remembered against the tile, not saved: re-apply after loading.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |
| `modelId` | `int` | A number registered with `add`. |

**Returns** `bool` — True when the tile and the model id are both valid.

### battleModelExists

```
game.models.battleModelExists(modelName: string) -> bool
```

Does a battle model of this name exist - a `type` out of descr_model_battle, not one of the strategy models above.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelName` | `string` | Battle model name. |

**Returns** `bool` — True when the model database has it.

### clearLayersOnTile

```
game.models.clearLayersOnTile(x: int, y: int) -> bool
```

Remove every layer from a tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `bool` — True when there were any.

### clearOffmap

```
game.models.clearOffmap(settlement: string, isPort: bool) -> bool
```

Use the models in descr_offmap_models.txt again for the next battle.

| Parameter | Type | Description |
| --- | --- | --- |
| `settlement` | `string` | Internal settlement label. |
| `isPort` | `bool` | True for the port, false for the settlement. |

**Returns** `bool` — True if there was an override to clear.

### clearOnTile

```
game.models.clearOnTile(x: int, y: int) -> bool
```

Drop the model override on a tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `bool` — True when there was one.

### drawAt

```
game.models.drawAt(modelId: int, x: int, y: int, scale: float) -> bool
```

Draw a registered model at a tile with nothing behind it - no object, no selection, no fog of war. Calling it again with the same number at another tile draws it in both places.

With `animated_script_models true` in descr_ex.txt, a .cas that carries node animation keys plays its animation in a loop: each geometry moves with the node it is bound to, and each copy starts at its own point of the loop. A .cas without keys draws still, as always.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelId` | `int` | The registered number. |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |
| `scale` | `float` | Uniform scale; 1.0 is the model's own size. |

**Returns** `bool` — True when the model id and the tile are both valid.

### exists

```
game.models.exists(modelId: int) -> bool
```

Is a model registered under this number.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelId` | `int` | The number. |

**Returns** `bool` — True when it is.

### generateSprite

```
game.models.generateSprite(modelName: string) -> bool
```

Render the unit sprite sheet for one battle model. Refuses a model the database does not have and a model marked `no_sprites`. Works on both games; on Rome the model set has to be loaded, and there is no no_sprites flag to refuse on.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelName` | `string` | Battle model name. |

**Returns** `bool` — True when the sprites were generated.

### removeLayerOnTile

```
game.models.removeLayerOnTile(x: int, y: int, modelId: int) -> bool
```

Remove one layer from a tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |
| `modelId` | `int` | The layer's number. |

**Returns** `bool` — True when it was there.

### replaceBattleMap

```
game.models.replaceBattleMap(label: string, x: int, y: int, fileName: string, weather: string, dayTime: string) -> bool
```

Point a strategy tile at a different custom battle map, and it wins over a custom_tiles_db.txt entry for the same tile. The filename is relative to the campaign's `custom_tiles` folder. Not saved, so re-apply it after loading. `dayTime` works on both games; `weather` is honoured on Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | A name for the entry; must not be empty. |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |
| `fileName` | `string` | Battle map file, e.g. "hornburg_amb.wfc". |
| `weather` | `string` | Weather pattern name, e.g. "clear". |
| `dayTime` | `string` | Medieval II: sunrise, morning, midday, afternoon, sunset, night. Rome: sunrise, midnight, mid_morning, midday, mid_evening, sunset, night - Rome has no afternoon. |

**Returns** `bool` — True when the tile and the filename are both valid.

### setOffmap

```
game.models.setOffmap(settlement: string, path: string, scale: float, isPort: bool) -> bool
```

Override a settlement or its port on the horizon in the next battle. Reapply after loading a save.

| Parameter | Type | Description |
| --- | --- | --- |
| `settlement` | `string` | Internal settlement label. |
| `path` | `string` | Path to a .cas asset from the mod folder. |
| `scale` | `float` | Positive size multiplier, as in descr_offmap_models.txt. |
| `isPort` | `bool` | True for the port, false for the settlement. |

**Returns** `bool` — True if the override was recorded.

### setOnTile

```
game.models.setOnTile(x: int, y: int, modelId: int, secondModelId: int) -> bool
```

Put a registered model on whatever stands on a tile - a settlement, a fort and its walls, a port and its dock, a watchtower or a resource. Pass the same number twice when the object has only one model.

The override is remembered against the tile, so it survives a settlement upgrade and a load - but it is not saved, so re-apply it after loading.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |
| `modelId` | `int` | Main model. |
| `secondModelId` | `int` | Fort wall or port dock model. |

**Returns** `bool` — True when the tile and the model id are both valid.

### stopDrawing

```
game.models.stopDrawing(modelId: int) -> bool
```

Take down every model drawn under this number, at every tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelId` | `int` | The registered number. |

**Returns** `bool` — True when something was being drawn.
