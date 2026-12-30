---
title: "tradeResource"
description: "A trade resource standing on the map."
slug: modders/scripting/reference/lua/traderesource
titleCaseHeadings: false
---

A trade resource standing on the map. Addressed by its tile.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `canPlaceOnLand` (M2EX only) | `bool`<br />read-only | Land is allowed by the type policy, including legacy land placement. |
| `canPlaceOnSea` (M2EX only) | `bool`<br />read-only | Explicit sea placement flag is enabled. |
| `canPlaceOnWasteland` (M2EX only) | `bool`<br />read-only | Explicit wasteland placement flag is enabled. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `placementMask` (M2EX only) | `int`<br />read-only | Placement flags: 0 legacy, 1 land, 2 sea, 4 wasteland; flags may be combined. |
| `regionID` | `int`<br />read/write | The region the resource counts towards. ⚠ Writing it moves only this half: the region's own resource list is built at map load and is not updated. |
| `resourceID` | `int`<br />read/write | Which resource type this is. The write is refused: the type is fixed at construction and the region's resource mask was stamped from it, so changing it would need the description re-resolved and the mask re-derived. That mask is separately writable as `regionStruct.resourceTypesBitMap`. |
| `settlement` | `settlementStruct?`<br />read/write | The settlement that works this resource, or nil. |
| `typeName` | `string`<br />read-only | Internal resource type name from descr_sm_resources.txt. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xCoord` | `int`<br />read/write | The resource's tile x. The write is refused - use `moveTo(x, y)`. A map resource's identity IS its tile, so writing one coordinate would invalidate your own handle before you could write the other. |
| `yCoord` | `int`<br />read/write | The resource's tile y. See `xCoord`. |

## Methods

### canMoveTo

**M2EX only.**

```
tradeResource:canMoveTo(x: int, y: int) -> bool
```

Check the current destination without moving or modifying the resource.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — Whether the move is allowed.

### getResourceHasMine

```
tradeResource:getResourceHasMine() -> bool
```

Whether this resource type can have a mine built on it.

**Returns** `bool`

### getResourceID

```
tradeResource:getResourceID() -> int
```

The resource type index.

**Returns** `int`

### getResourceImage

```
tradeResource:getResourceImage() -> string
```

The resource's icon path.

**Returns** `string`

### getResourceValue

```
tradeResource:getResourceValue() -> int
```

The resource's trade value from descr_sm_resources.txt.

**Returns** `int`

### hasMineBuilt

```
tradeResource:hasMineBuilt() -> bool
```

Whether the mine has actually been built.

**Returns** `bool`

### moveTo

```
tradeResource:moveTo(x: int, y: int) -> bool
```

Move the resource to another tile, carrying the owning region's resource list, its resource-type mask and the settlement that works it. Refused when the tile cannot hold a resource by the engine's own placement rule. The move is saved. Any `tradeResource` you are holding is keyed on the resource's TILE, so it names the old tile after this returns; re-fetch it.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — false when the move was refused.

### setStratModel

```
tradeResource:setStratModel(modelID: int) -> bool
```

Give this resource a different strategy model. Refused: the model lives on the shared resource description, so setting it here would change every resource of the type rather than this one.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelID` | `int` |  |

**Returns** `bool` — always false.
