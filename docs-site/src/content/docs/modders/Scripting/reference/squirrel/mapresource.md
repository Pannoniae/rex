---
title: "MapResource"
description: "A trade resource standing on the map."
slug: modders/scripting/reference/squirrel/mapresource
titleCaseHeadings: false
---

A trade resource standing on the map. Addressed by its tile.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `canPlaceOnLand` (M2EX only) | `bool`<br />read-only | Land is allowed by the type policy, including legacy land placement. |
| `canPlaceOnSea` (M2EX only) | `bool`<br />read-only | Explicit sea placement flag is enabled. |
| `canPlaceOnWasteland` (M2EX only) | `bool`<br />read-only | Explicit wasteland placement flag is enabled. |
| `displayName` | `string`<br />read-only | The resource's name as the player sees it, honouring a modded localised_name. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasMine` | `bool`<br />read-only | Whether the type can have a mine. |
| `id` | `int`<br />read-only | The resource type index. |
| `image` | `string`<br />read-only | The resource's icon path. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isShown` | `bool`<br />read-only | Whether it is drawn on the map. One that is not, such as a dormant slave resource, is not counted on the settlement's trade scroll. |
| `mineBuilt` | `bool`<br />read-only | Whether the mine is built. |
| `placementMask` (M2EX only) | `int`<br />read-only | Placement flags: 0 legacy, 1 land, 2 sea, 4 wasteland; flags may be combined. |
| `regionId` | `int`<br />read-only | The region it counts towards. |
| `settlement` | `Settlement?`<br />read/write | The settlement working this resource. |
| `tooltip` | `string`<br />read-only | The resource's tooltip text, already resolved: the mine variant while it is being mined, then a localised_tooltip override, then the plain one, then the name. |
| `typeName` | `string`<br />read-only | Internal resource type name from descr_sm_resources.txt. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `value` | `int`<br />read-only | The resource's trade value. |
| `x` | `int`<br />read-only | The resource's tile x. |
| `y` | `int`<br />read-only | The resource's tile y. |

## Methods

### canMoveTo

**M2EX only.**

```
MapResource.canMoveTo(x: int, y: int) -> bool
```

Check the current destination without moving or modifying the resource.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — Whether the move is allowed.

### isValid

```
MapResource.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### moveTo

```
MapResource.moveTo(x: int, y: int) -> bool
```

Move the resource to another tile, carrying the owning region's resource list, its resource-type mask and the settlement that works it. Refused when the tile cannot hold a resource by the engine's own placement rule. The move is saved. A `MapResource` is keyed on the resource's TILE, so the one you are holding names the old tile after this returns.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — false when the move was refused.
