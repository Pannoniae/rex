---
title: "M2TWEOPFBX"
description: "Load .fbx models at runtime and place them on the map."
slug: modders/scripting/reference/lua/m2tweopfbx
titleCaseHeadings: false
---

Load .fbx models at runtime and place them on the map. Load a model with an id of your choosing, then create as many objects from it as you like.

⚠ Nothing here is saved. Re-create your models and objects on load.

## Functions

### addFbxModel

```
M2TWEOPFBX.addFbxModel(modelPath: string, texturePath: string, modelID: int) -> bool
```

Load an .fbx file and remember a texture for it. The model's own materials and texture paths are ignored - the .dds you pass is drawn on the whole model.

Returns false and logs the reason when the id is taken, either path is empty or unreadable, or the file is beyond what the engine can draw: more than 21844 triangles, more than 72 bones, or no meshes at all.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelPath` | `string` | Path to the .fbx file. |
| `texturePath` | `string` | Path to the .dds to draw it with. |
| `modelID` | `int` | The id you will refer to this model by. |

**Returns** `bool` — True when the model loaded.

### addFbxObject

```
M2TWEOPFBX.addFbxObject(modelID: int, objectID: int) -> fbxObject?
```

Place a new object using a loaded model. ⚠ Object ids are not checked for uniqueness - `getFbxObject` returns the first match.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelID` | `int` | The id passed to `addFbxModel`. |
| `objectID` | `int` | The id you will refer to this object by. |

**Returns** `fbxObject?` — The new object, or nil when no such model is loaded.

### deleteFbxModel

```
M2TWEOPFBX.deleteFbxModel(modelID: int) -> bool
```

Unload a model AND delete every object placed with it.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelID` | `int` | The id passed to `addFbxModel`. |

**Returns** `bool` — True when a model with that id existed.

### deleteFbxObject

```
M2TWEOPFBX.deleteFbxObject(object: fbxObject) -> bool
```

Remove a placed object. The model stays loaded.

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `fbxObject` | The object, not its id. |

**Returns** `bool` — True when the object existed.

### getFbxModel

```
M2TWEOPFBX.getFbxModel(modelID: int) -> fbxModel?
```

Find a loaded model by the id you gave it.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelID` | `int` | The id passed to `addFbxModel`. |

**Returns** `fbxModel?` — The model, or nil.

### getFbxObject

```
M2TWEOPFBX.getFbxObject(objectID: int) -> fbxObject?
```

Find a placed object by the id you gave it.

| Parameter | Type | Description |
| --- | --- | --- |
| `objectID` | `int` | The id passed to `addFbxObject`. |

**Returns** `fbxObject?` — The first object with that id, or nil.

### getFbxObjectAnimState

```
M2TWEOPFBX.getFbxObjectAnimState(object: fbxObject) -> bool
```

Whether the animation is playing.

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `fbxObject` | The object, not its id. |

**Returns** `bool` — True when it plays.

### getFbxObjectCoords

```
M2TWEOPFBX.getFbxObjectCoords(object: fbxObject) -> float
```

The object's position, as three separate values in the same order `setFbxObjectCoords` takes: `local x, y, z = ...`.

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `fbxObject` | The object, not its id. |

**Returns** `float` — x, y and z.

### getFbxObjectDrawState

```
M2TWEOPFBX.getFbxObjectDrawState(object: fbxObject) -> bool
```

Whether the object is being drawn.

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `fbxObject` | The object, not its id. |

**Returns** `bool` — True when it is drawn.

### getFbxObjectDrawType

```
M2TWEOPFBX.getFbxObjectDrawType(object: fbxObject) -> int
```

Where the object is drawn: 1 strategy map, 2 battle map, 0 both.

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `fbxObject` | The object, not its id. |

**Returns** `int` — 1, 2 or 0.

### getFbxObjectSize

```
M2TWEOPFBX.getFbxObjectSize(object: fbxObject) -> float
```

The object's uniform scale.

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `fbxObject` | The object, not its id. |

**Returns** `float` — The scale.

### setFbxObjectAnimState

```
M2TWEOPFBX.setFbxObjectAnimState(object: fbxObject, isAnimationNeeded: bool)
```

Play or freeze the file's animation. False freezes at the first frame.

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `fbxObject` | The object, not its id. |
| `isAnimationNeeded` | `bool` | True to play it. |

### setFbxObjectCoords

```
M2TWEOPFBX.setFbxObjectCoords(object: fbxObject, x: float, y: float, z: float)
```

Move the object. ⚠ x and y are the map plane and z is HEIGHT, not the other way round. Kept for compatibility with scripts written against older versions.

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `fbxObject` | The object, not its id. |
| `x` | `float` | World x. |
| `y` | `float` | World y, the second map-plane axis. |
| `z` | `float` | Height. |

### setFbxObjectDrawState

```
M2TWEOPFBX.setFbxObjectDrawState(object: fbxObject, isDrawNeeded: bool)
```

Show or hide the object.

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `fbxObject` | The object, not its id. |
| `isDrawNeeded` | `bool` | True to draw it. |

### setFbxObjectDrawType

```
M2TWEOPFBX.setFbxObjectDrawType(object: fbxObject, drawType: int)
```

Where the object is drawn: 1 strategy map, 2 battle map, 0 both. Default 1. Any other value is ignored.

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `fbxObject` | The object, not its id. |
| `drawType` | `int` | 1, 2 or 0. |

### setFbxObjectSize

```
M2TWEOPFBX.setFbxObjectSize(object: fbxObject, sizeModifier: float)
```

Set the uniform scale. Default 0.001. A zero or negative value is ignored.

| Parameter | Type | Description |
| --- | --- | --- |
| `object` | `fbxObject` | The object, not its id. |
| `sizeModifier` | `float` | The scale. |
