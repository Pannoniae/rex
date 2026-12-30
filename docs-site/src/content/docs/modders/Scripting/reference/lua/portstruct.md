---
title: "portStruct"
description: "A port's land section."
slug: modders/scripting/reference/lua/portstruct
titleCaseHeadings: false
---

A port's land section. Addressed by its tile; the dock is a separate object on a separate tile, reachable through `dock`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `blockadingArmy` | `armyStruct?`<br />read/write | The fleet blockading the port, or nil. Writing it starts a blockade. |
| `cultureID` | `int`<br />read/write | The culture whose port model is used. The write is refused: the culture also picks the stamped model description on BOTH halves of the port, per level, and re-stamping those is PORT::upgrade()'s job. |
| `dock` | `coordPair`<br />read-only | Where the port's dock sits, as a `coordPair`. |
| `dockedArmy` | `armyStruct?`<br />read-only | The fleet sitting on the dock tile, or nil. ⚠ EOP hangs this off a separate `dockStruct`; the dock here is a tile, so the field lives on the port. Not the same as `blockadingArmy`, which is the army on the LAND half of the port. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `numTurnsBlocked` | `int`<br />read/write | How long the blockade has run. Writing it re-arms the existing blockade; refused when nothing is blockading. |
| `ownerFaction` | `factionStruct?`<br />read/write | Who controls the port. Writing it runs the engine's handover, which also moves the dock and the rally point. |
| `regionID` | `int`<br />read/write | The region the port is in. The write is refused: it follows the settlement the port belongs to and the tile it was built on, so the number alone moves nothing - repoint `settlement` if that is the intent. |
| `settlement` | `settlementStruct?`<br />read/write | The settlement the port belongs to. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xCoord` | `int`<br />read/write | The port's tile x. The write is refused: a port is a land building plus a dock on two paired tiles and your handle IS the land tile - set the region's `portEntranceXCoord` and let the engine build there. |
| `yCoord` | `int`<br />read/write | The port's tile y. See `xCoord`. |
