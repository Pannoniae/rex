---
title: "mountStruct"
description: "One record of descr_mount.txt - the physical description of a horse, camel, elephant, chariot or scorpion cart."
slug: modders/scripting/reference/lua/mountstruct
titleCaseHeadings: false
---

One record of descr_mount.txt - the physical description of a horse, camel, elephant, chariot or scorpion cart. Addressed by its record index, which is stable for the process: the database is filled once at startup and never compacted. Reached from `eduEntry.mount`, or by name through `M2TWEOP.getMount`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `bannerHeight` | `float`<br />read/write | Height the unit banner floats at above a mounted soldier. |
| `buoyancyOffset` | `float`<br />read/write | Vertical offset applied when the mount is in water. The engine spells the member `bouyancy_offset`. |
| `elephantAttackDelay` | `float`<br />read/write | Seconds between the elephant's own attacks; the field descr_mount has always had. |
| `elephantDeadRadius` | `float`<br />read/write | Collision radius of the elephant's corpse. |
| `elephantNumberOfRiders` | `int`<br />read/write | How many riders the howdah carries. Capped at 15 - the offset array is exactly that long and the placement code walks this count, so a larger value reads off the end every time an elephant is placed. |
| `elephantRootNodeHeight` | `float`<br />read/write | Height of the elephant's root node above the ground. |
| `elephantTuskRadius` | `float`<br />read/write | Radius of the tusk collision volume. |
| `elephantTuskZ` | `float`<br />read/write | Forward offset of the tusk collision volume. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `height` | `float`<br />read/write | Collision height. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `mass` | `float`<br />read/write | ⚠ The name is a misnomer: this reads and writes the collision RADIUS, not the mass. Kept for compatibility with scripts written against older versions, which are calibrated against it - use `massActual` for the mass, or `radius`, which is the same field under its own name. |
| `massActual` | `float`<br />read/write | The mount's real mass, for the charge impact solver - `mass` is a misnomer for the radius and has to stay that way, so this is the name that means what it says. Zero or negative is refused - the solver divides by it. |
| `modelName` | `string`<br />read/write | The `model` line - the skeleton and rig this mount uses, and the key its render-variant pool is built from. Writing it re-runs the model link for this record alone. ⚠ On a chariot or scorpion cart the write lands and reads back but changes nothing visible: those two are rendered from their draught horse's record, and only ever look at this line once the record is moved to a non-towed class. |
| `mountClass` | `int`<br />read/write | The mount class: 0 horse, 1 camel, 2 elephant, 3 chariot, 4 scorpion cart, 5 none. The class picks which record the model link reads, so the write redoes the link - a non-towed class through this record's own `model`, a chariot or scorpion cart through its draught horse's. ⚠ Moving INTO chariot or scorpion cart needs the record's descr_mount `horse_type` to already name a mount of class horse; nothing here can set that, so a record that was never a chariot in the file is refused, with the reason. |
| `name` | `string`<br />read/write | The record's internal name, as spelled in descr_mount.txt. Writing it renames the record in place and rebuilds the database's by-name index - but every EDU `mount` line and every chariot `horse_type` naming the old one stops resolving, so it is logged loudly. Refused when another record already answers to that name. |
| `radius` | `float`<br />read/write | Collision radius, which is also the formation spacing floor. Negative is refused. Units already formed up keep the spacing they were formed with until they re-form. |
| `riderOffSetX` | `float`<br />read/write | Rider seat offset across the mount. ⚠ Note the capital S in `OffSet`. |
| `riderOffSetY` | `float`<br />read/write | Rider seat offset up. ⚠ Note the capital S in `OffSet`. |
| `riderOffsetZ` | `float`<br />read/write | Rider seat offset along the mount. ⚠ Note the lower-case s in `Offset`, while its two siblings have an upper-case S. Kept for compatibility with scripts written against older versions. |
| `rootNodeHeight` | `float`<br />read/write | Height of the mount's root node above the ground. The horse block's - an elephant record uses `elephantRootNodeHeight`. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xRadius` | `float`<br />read/write | Collision half-extent across the mount. |
| `yOffset` | `float`<br />read/write | Offset of the collision box along the mount. Medieval II only - Rome's mount record has no such field; it reads 0 and the write refuses there. |
| `yRadius` | `float`<br />read/write | Collision half-extent along the mount. |

## Methods

### getElephantRiderOffset

```
mountStruct:getElephantRiderOffset(index: int) -> table?
```

One rider's seat offset in the howdah, as a table with the three `vector3` keys. nil when the index is outside `elephantNumberOfRiders`. ⚠ The table is a snapshot, not a live view into the record - use `setElephantRiderOffset` to move a seat.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0-based rider slot. |

**Returns** `table?` — { xCoord, yCoord, zCoord }, or nil.

### setElephantRiderOffset

```
mountStruct:setElephantRiderOffset(index: int, x: float, y: float, z: float) -> bool
```

Move one rider's seat in the howdah. The table `getElephantRiderOffset` hands back is a snapshot, so this is the only way to change a seat.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0-based rider slot. |
| `x` | `float` | Across the elephant. |
| `y` | `float` | Up. |
| `z` | `float` | Along the elephant. |

**Returns** `bool` — False when the slot is outside the rider count.
