---
title: "Crusade"
description: "The campaign's crusade slot."
slug: modders/scripting/reference/squirrel/crusade
titleCaseHeadings: false
---

The campaign's crusade slot. There is exactly one and it always exists - a crusade that is not running has no target and an outcome of 0.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `catholicReligionId` | `int`<br />read-only | The religion index of "catholic", or -1. |
| `endTurn` | `int`<br />read/write | ⚠ The turn the LAST crusade ENDED, which the AI reads as a cooldown - not the join deadline, which is startTurn + length. Writable 0 .. the current turn. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hereticReligionId` | `int`<br />read-only | The religion index of "heretic", or -1. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `joinWindow` | `int`<br />read/write | The join window in turns, counted from startTurn. Lengthening it gives a crusade more time before the no-progress test starts. |
| `orthodoxReligionId` | `int`<br />read-only | The religion index of "orthodox", or -1 when the mod has no such religion. |
| `outcome` | `int`<br />read/write | How the last crusade ended: 0 none, 1 success, 2 failure, 3 cancelled. ⚠ The RECORD only - stop() is what ends a running crusade and pays out. |
| `startTurn` | `int`<br />read/write | The turn the crusade was called. Writable 0 .. the current turn: the join-window test subtracts it in unsigned arithmetic, so a start turn in the future reads as "the window closed long ago". |
| `target` | `Settlement?`<br />read-only | The settlement the crusade is called against, or null when none is running. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### factionFought

```
Crusade.factionFought(factionId: int) -> bool
```

Whether a faction has fought at the target.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### factionInTarget

```
Crusade.factionInTarget(factionId: int) -> bool
```

Whether a faction has reached the target region.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### factionJoined

```
Crusade.factionJoined(factionId: int) -> bool
```

Whether a faction has joined.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### factionJoinedLastTurn

```
Crusade.factionJoinedLastTurn(factionId: int) -> bool
```

Whether a faction joined during the previous turn.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### isValid

```
Crusade.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### rewardMoney

```
Crusade.rewardMoney(factionId: int) -> int
```

Denari a faction is paid when the crusade succeeds.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `int` — 0 for an out-of-range id.

### rewardUnits

```
Crusade.rewardUnits(factionId: int) -> int
```

How many of a faction's units get the experience bonus. A unit COUNT, not a chevron level.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `int`

### setRewardMoney

```
Crusade.setRewardMoney(factionId: int, money: int) -> bool
```

Set the denari reward for a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |
| `money` | `int` |  |

**Returns** `bool`

### setRewardUnits

```
Crusade.setRewardUnits(factionId: int, units: int) -> bool
```

Set how many of a faction's units get the experience bonus.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |
| `units` | `int` |  |

**Returns** `bool`

### start

```
Crusade.start(target: Settlement, timeToJoin: int, caller: Character) -> bool
```

Call a crusade. Refused while one is already running - starting over would repoint the target without stopping the old one, stranding every general already marching.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Settlement` |  |
| `timeToJoin` | `int` | the join window in turns; the game uses 10. |
| `caller` | `Character` | who called it; may be null. |

**Returns** `bool`

### stop

```
Crusade.stop(result: int) -> bool
```

End the running crusade and pay out.

| Parameter | Type | Description |
| --- | --- | --- |
| `result` | `int` | 0 none, 1 success, 2 failure, 3 cancelled. |

**Returns** `bool`
