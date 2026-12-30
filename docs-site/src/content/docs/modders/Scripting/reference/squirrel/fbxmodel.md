---
title: "FbxModel"
description: "An .fbx file loaded at runtime."
slug: modders/scripting/reference/squirrel/fbxmodel
titleCaseHeadings: false
---

An .fbx file loaded at runtime. Load it once, then `place()` as many objects from it as you need. Nothing here is saved - re-load on campaign start.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `boneCount` | `int`<br />read-only | Bones in the matrix palette. Bone 0 is the identity, so an unskinned model reports 1. |
| `duration` | `float`<br />read-only | Animation length in seconds; 0 when there is none. |
| `frameCount` | `int`<br />read-only | Sampled animation frames; 1 when the file has no animation or its first animation never moves anything. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `key` | `int`<br />read-only | The id this model occupies in the Lua `M2TWEOPFBX` API. Only interesting when a Lua script shares the same models; nothing here asks for one. |
| `objectCount` | `int`<br />read-only | Objects currently placed with this model. |
| `path` | `string`<br />read-only | The path the .fbx was loaded from. |
| `texture` | `string`<br />read-only | The .dds bound when it draws. The .fbx's own materials are ignored. |
| `triangleCount` | `int`<br />read-only | Triangles in the imported mesh. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `vertexCount` | `int`<br />read-only | Vertices after welding. |

## Methods

### isValid

```
FbxModel.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### place

```
FbxModel.place() -> FbxObject?
```

Place a new object using this model, at the origin, hidden nowhere and playing. Set its `position` and `size` next.

**Returns** `FbxObject?` — The new object.

### unload

```
FbxModel.unload() -> bool
```

Unload the model and remove every object placed with it.

**Returns** `bool` — True when it was loaded.
