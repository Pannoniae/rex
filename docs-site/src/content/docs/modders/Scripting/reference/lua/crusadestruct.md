---
title: "crusadeStruct"
description: "The campaign's crusade slot."
slug: modders/scripting/reference/lua/crusadestruct
titleCaseHeadings: false
---

The campaign's crusade slot. There is exactly one and it always exists - a crusade that is not running has no target and an outcome of 0. Medieval II only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `catholicID` | `int`<br />read/write | The religion index of "catholic", or -1. Write refused. |
| `endTurn` | `int`<br />read/write | ⚠ The turn the LAST crusade ENDED - `stop` stamps it, and the AI reads it as a cooldown before calling another. It is not the join deadline; that is `startTurn + length`. Writable, 0 .. the current turn. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hereticID` | `int`<br />read/write | The religion index of "heretic", or -1. Write refused. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `length` | `int`<br />read/write | The join window in turns, counted from `startTurn`, as handed to `start`. Writable, and it takes effect next round - lengthening it is how a script gives a crusade more time before the no-progress test starts. |
| `orthodoxID` | `int`<br />read/write | The religion index of "orthodox", or -1 when the mod has no such religion. The write is refused because there is no field: the value is looked up in descr_religions by name on every read, so changing it would mean renaming a religion. |
| `outcome` | `int`<br />read/write | How the last crusade ended: 0 none, 1 success, 2 failure, 3 cancelled. Writable, but ⚠ it is only the RECORD - `stop` is what ends a running crusade, pays the rewards and releases the generals. Writing this ends nothing. |
| `startTurn` | `int`<br />read/write | The turn the crusade was called. Writable, 0 .. the current turn: the join-window test computes `turn - startTurn` in unsigned arithmetic, so a start turn in the FUTURE would read as "the window closed long ago" and end the crusade. |
| `targetSettlement` | `settlementStruct?`<br />read/write | The settlement the crusade is called against, or nil when none is running. The target is also what the per-faction roving eyes watch and what every joined general is pathing to, so the write is refused - call `start`. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### factionFought

```
crusadeStruct:factionFought(factionID: int) -> bool
```

Whether a faction has fought at the crusade target.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### factionInTarget

```
crusadeStruct:factionInTarget(factionID: int) -> bool
```

Whether a faction has reached the target region.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### factionJoined

```
crusadeStruct:factionJoined(factionID: int) -> bool
```

Whether a faction has joined this crusade.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### factionJoinedLastTurn

```
crusadeStruct:factionJoinedLastTurn(factionID: int) -> bool
```

Whether a faction joined during the previous turn.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### getReward

```
crusadeStruct:getReward(factionID: int) -> crusadeReward?
```

What a faction is owed for winning. A live view - writing to it changes the payout.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `crusadeReward?` — nil for an out-of-range faction id.

### start

```
crusadeStruct:start(target: settlementStruct, timeToJoin: int, caller: character) -> bool
```

Call a crusade. Refused while one is already running - `start` would repoint the target and rebuild the roving eyes without stopping the old one, stranding every general already marching. Call `stop` first.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `settlementStruct` |  |
| `timeToJoin` | `int` | the join window in turns; the game uses 10. |
| `caller` | `character` | who called it; may be nil. |

**Returns** `bool` — whether it was called.

### stop

```
crusadeStruct:stop(result: int) -> bool
```

End the running crusade and pay out.

| Parameter | Type | Description |
| --- | --- | --- |
| `result` | `int` | 0 none, 1 success, 2 failure, 3 cancelled. |

**Returns** `bool` — false when none is running or the result is out of range.
