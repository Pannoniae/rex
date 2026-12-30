---
title: "jihadStruct"
description: "The campaign's jihad slot."
slug: modders/scripting/reference/lua/jihadstruct
titleCaseHeadings: false
---

The campaign's jihad slot. Same shape as `crusadeStruct` and the same one-per- campaign rule. Medieval II only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `endTurn` | `int`<br />read/write | ⚠ The turn the LAST jihad ENDED, not the join deadline - see `crusadeStruct.endTurn`. Writable, 0 .. the current turn. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `length` | `int`<br />read/write | The join window in turns, counted from `startTurn`. Writable; see `crusadeStruct.length`. |
| `muslimID` | `int`<br />read/write | The religion index of "islam", or -1 when the mod has no such religion. A cached lookup of a fixed name; the write is refused. |
| `outcome` | `int`<br />read/write | How the last jihad ended: 0 none, 1 success, 2 failure, 3 cancelled. Writable, but it is only the RECORD - `stop` is what ends a running jihad and pays out. |
| `startTurn` | `int`<br />read/write | The turn the jihad was called. Writable, 0 .. the current turn; see `crusadeStruct.startTurn` for why the range is one-sided. |
| `targetSettlement` | `settlementStruct?`<br />read/write | The settlement the jihad is called against, or nil. Write refused - the target is what "a jihad is running" MEANS, and what the roving eyes and every joined general are pointed at. Use `stop` then `start`. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### factionFought

```
jihadStruct:factionFought(factionID: int) -> bool
```

Whether a faction has fought at the jihad target.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### factionInTarget

```
jihadStruct:factionInTarget(factionID: int) -> bool
```

Whether a faction has reached the target region.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### factionJoined

```
jihadStruct:factionJoined(factionID: int) -> bool
```

Whether a faction has joined this jihad.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### factionJoinedLastTurn

```
jihadStruct:factionJoinedLastTurn(factionID: int) -> bool
```

Whether a faction joined during the previous turn.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### getReward

```
jihadStruct:getReward(factionID: int) -> crusadeReward?
```

What a faction is owed for winning. A live view.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `crusadeReward?` — nil for an out-of-range faction id.

### start

```
jihadStruct:start(target: settlementStruct, timeToJoin: int, caller: character) -> bool
```

Call a jihad. Refused while one is already running.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `settlementStruct` |  |
| `timeToJoin` | `int` | the join window in turns; the game uses 10. |
| `caller` | `character` | who called it; may be nil. |

**Returns** `bool` — whether it was called.

### stop

```
jihadStruct:stop(result: int) -> bool
```

End the running jihad and pay out.

| Parameter | Type | Description |
| --- | --- | --- |
| `result` | `int` | 0 none, 1 success, 2 failure, 3 cancelled. |

**Returns** `bool` — false when none is running or the result is out of range.
