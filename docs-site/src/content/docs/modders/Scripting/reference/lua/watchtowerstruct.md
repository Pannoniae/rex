---
title: "watchtowerStruct"
description: "A watchtower."
slug: modders/scripting/reference/lua/watchtowerstruct
titleCaseHeadings: false
---

A watchtower. Addressed by its tile, because the manager compacts its array when one is removed.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `blockingArmy` | `armyStruct?`<br />read/write | The army occupying the tower, or nil. |
| `faction` | `factionStruct?`<br />read/write | The same owner as `factionID`, as a reference. |
| `factionID` | `int`<br />read/write | Who owns the tower. Writing it runs the engine's handover. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `regionID` | `int`<br />read/write | The region the tower is in. The write is refused: it follows the tile, and the region's own watchtower list is looked up THROUGH this field - writing it strands the tower in the old list. |
| `settlement` | `settlementStruct?`<br />read/write | The settlement the tower belongs to - the strat renderer reads it for the faction to draw the tower for. Writable; a null is refused, because that read is unguarded and would crash the next strat frame. The tower's controlling faction is separate (`faction` / `factionID`). |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xCoord` | `int`<br />read/write | The tower's tile x. The write is refused - use `moveTo(x, y)`. A watchtower's identity IS its tile, so writing one coordinate would invalidate your own handle before you could write the other. |
| `yCoord` | `int`<br />read/write | The tower's tile y. See `xCoord`. |

## Methods

### moveTo

```
watchtowerStruct:moveTo(x: int, y: int) -> bool
```

Move the watchtower to another tile, carrying the tile flags, the region's watchtower list, the fog of war, the remembered shrouds and the aerial map. Refused when the tile cannot hold a tower by the engine's own placement rule. Any `watchtowerStruct` you are holding is keyed on the tower's TILE, so it names the old tile after this returns; re-fetch it.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — false when the move was refused.
