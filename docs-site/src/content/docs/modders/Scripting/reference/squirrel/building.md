---
title: "Building"
description: "One constructed building inside a settlement."
slug: modders/scripting/reference/squirrel/building
titleCaseHeadings: false
---

One constructed building inside a settlement. Not the export_descr_buildings record - that is BuildingType.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `canDismantle` | `int`<br />read-only | Whether the building info scroll's destroy button would be enabled for the local player. 0 enabled. 1 wrong settlement, 2 something queued already works on this building, 3 queue full, 4 cannot afford it, 5 queue refused it, 6 conflicts with another building, 7 this building does not allow it, 8 not the local player's building, 9 this building can never be demolished (no_destroy, the core building, a blockaded port), 10 demolition is switched off in descr_caps_ex. |
| `canDowngrade` | `int`<br />read-only | Whether the downgrade button would be enabled for the local player. 0 enabled. 1 wrong settlement, 2 something queued already works on this building, 3 queue full, 4 cannot afford it, 5 queue refused it, 6 conflicts with another building, 7 this building does not allow it, 8 not the local player's building, 10 downgrading is switched off in descr_caps_ex (the scroll shows no button). |
| `canSidegrade` | `int`<br />read-only | Whether the sidegrade (convert to the owner's culture) button would be enabled for the local player. 0 enabled. 1 wrong settlement, 2 something queued already works on this building, 3 queue full, 4 cannot afford it, 5 queue refused it, 6 conflicts with another building, 7 this building does not allow it, 8 not the local player's building, 10 sidegrading is switched off in descr_caps_ex (the scroll shows no button). |
| `chainName` | `string`<br />read-only | The building chain name. |
| `dismantleCost` | `int`<br />read-only | The signed amount the destroy button's tooltip shows. Negative is a refund the faction gets (instant mode: the vanilla refund), positive is a price it pays (timed mode can be either, per the EDB dismantle_cost). 0 when the building can never be demolished. |
| `downgradeCost` | `int`<br />read-only | The price of downgrading one level, what the button's tooltip shows. -1 when this building cannot be downgraded. |
| `factionId` | `int`<br />read/write | The faction whose version of this building this is - it picks the model and the card, not the owner. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `health` | `int`<br />read/write | Health as a percentage, 0-100. Writing repairs or damages by the difference, which keeps the defences' battle-damage table in step. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `level` | `int`<br />read/write | The building's level within its chain. Writing goes through the engine's level_set, which stamps the creating faction and seeds the pools the level grants. |
| `levelName` | `string`<br />read-only | The name of the current level. |
| `settlement` | `Settlement`<br />read-only | The settlement this building is in. Immutable. |
| `sidegradeCost` | `int`<br />read-only | The price of converting this building to the owner's culture, what the button's tooltip shows. -1 when this building cannot be sidegraded. |
| `type` | `BuildingType`<br />read-only | The export_descr_buildings record this is an instance of. Immutable. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### dismantle

```
Building.dismantle() -> bool
```

Press the destroy button: in instant mode the building is razed now, in timed mode a dismantle goes into the construction queue. Goes through the same synced command as the button and plays its sound. Refused, with the error sound and a log line, unless canDismantle is 0.

**Returns** `bool` — True when it was done.

### downgrade

```
Building.downgrade() -> bool
```

Press the downgrade button: queue a one-level downgrade, through the same synced command and with the same sound. Refused, with the error sound and a log line, unless canDowngrade is 0.

**Returns** `bool` — True when it was queued.

### getUpkeep

```
Building.getUpkeep() -> int
```

Current building maintenance per turn. Medieval II only; 0 on Rome.

**Returns** `int`

### infoVisibleTo

```
Building.infoVisibleTo(faction: Faction, category: int) -> bool
```

Whether `faction` may see a category of this building's info under the spying rules (owner sees all). `category` is an Enum.SpyInfo value - for a building the one that matters is plugIns; port and fortification cards always show.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` | the viewing faction. |
| `category` | `int` | An Enum.SpyInfo value. |

**Returns** `bool` — whether that category is visible to `faction`.

### isValid

```
Building.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### showInfoScroll

```
Building.showInfoScroll() -> bool
```

Open the building info scroll on this building, as right-clicking its card does. It TOGGLES, like the unit one: called again for the same building it closes the scroll, so call it once per right-click and not per frame.

**Returns** `bool` — False when there is no campaign UI up.

### sidegrade

```
Building.sidegrade() -> bool
```

Press the sidegrade button: queue the culture conversion, through the same synced command and with the same sound. Refused, with the error sound and a log line, unless canSidegrade is 0.

**Returns** `bool` — True when it was queued.
