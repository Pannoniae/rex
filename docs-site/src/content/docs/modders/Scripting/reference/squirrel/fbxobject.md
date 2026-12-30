---
title: "FbxObject"
description: "One placed instance of an FbxModel."
slug: modders/scripting/reference/squirrel/fbxobject
titleCaseHeadings: false
---

One placed instance of an `FbxModel`. A decorative prop: it has no collision, nothing can select it, and it is not saved.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `drawType` | `int`<br />read/write | Where the object draws: 1 strategy map, 2 battle map, 0 both. Default 1. Any other value is refused. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `key` | `int`<br />read-only | The id this object occupies in the Lua `M2TWEOPFBX` API. 0 for anything this API created. |
| `model` | `FbxModel?`<br />read-only | The model this object draws. |
| `playing` | `bool`<br />read/write | Whether the file's animation plays. False freezes it at the first frame. |
| `position` | `table`<br />read-only | The object's world position as `{x, y, z}`. ⚠ ENGINE order - y is height. The Lua `M2TWEOPFBX.getFbxObjectCoords` puts height in z; this does not. |
| `size` | `float`<br />read/write | Uniform scale, default 0.001. Zero and negative values are refused. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `visible` | `bool`<br />read/write | Whether the object is drawn. |

## Methods

### isValid

```
FbxObject.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### remove

```
FbxObject.remove() -> bool
```

Remove this object. The model stays loaded.

**Returns** `bool` — True when it existed.

### setPosition

```
FbxObject.setPosition(x: float, y: float, z: float) -> bool
```

Move the object. ⚠ ENGINE order - y is height.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` | World x. |
| `y` | `float` | Height. |
| `z` | `float` | World z. |

**Returns** `bool` — True; the write always happens.
