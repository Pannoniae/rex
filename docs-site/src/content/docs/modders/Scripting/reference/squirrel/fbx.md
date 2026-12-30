---
title: "fbx"
description: "Runtime .fbx models and the props placed with them."
slug: modders/scripting/reference/squirrel/fbx
titleCaseHeadings: false
---

Runtime .fbx models and the props placed with them. A table rather than an object: there is one registry and it has no state of its own.

## Functions

### find

```
fbx.find(key: int) -> FbxModel?
```

Find a model by the id it has in the Lua `M2TWEOPFBX` API. Only useful alongside a script that uses that API.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `int` | The key. |

**Returns** `FbxModel?` — The model, or null.

### findObject

```
fbx.findObject(key: int) -> FbxObject?
```

Find an object by the id it has in the Lua `M2TWEOPFBX` API. Only useful alongside a script that uses that API; ids are not unique and this returns the first match.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `int` | The key. |

**Returns** `FbxObject?` — The object, or null.

### load

```
fbx.load(modelPath: string, texturePath: string) -> FbxModel?
```

Load an .fbx and the texture to draw it with. The file's own materials are ignored - one texture covers the whole model.

Null and a logged reason when the file cannot be read, or when it is beyond what the engine can draw: over 21844 triangles, over 72 bones, or no meshes at all.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelPath` | `string` | Path to the .fbx. |
| `texturePath` | `string` | Path to the .dds. |

**Returns** `FbxModel?` — The loaded model.
