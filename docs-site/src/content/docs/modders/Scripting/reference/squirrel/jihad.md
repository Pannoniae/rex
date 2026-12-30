---
title: "Jihad"
description: "The campaign's jihad slot."
slug: modders/scripting/reference/squirrel/jihad
titleCaseHeadings: false
---

The campaign's jihad slot. Same shape as Crusade.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `endTurn` | `int`<br />read/write | ⚠ The turn the LAST jihad ENDED, not the join deadline. Writable 0 .. the current turn. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `joinWindow` | `int`<br />read/write | The join window in turns, counted from startTurn. |
| `muslimReligionId` | `int`<br />read-only | The religion index of "islam", or -1 when the mod has no such religion. |
| `outcome` | `int`<br />read/write | How the last jihad ended: 0 none, 1 success, 2 failure, 3 cancelled. ⚠ The RECORD only - stop() ends a running jihad. |
| `startTurn` | `int`<br />read/write | The turn the jihad was called. Writable 0 .. the current turn; see Crusade.startTurn. |
| `target` | `Settlement?`<br />read-only | The settlement the jihad is called against, or null. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### factionFought

```
Jihad.factionFought(factionId: int) -> bool
```

Whether a faction has fought at the target.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### factionInTarget

```
Jihad.factionInTarget(factionId: int) -> bool
```

Whether a faction has reached the target region.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### factionJoined

```
Jihad.factionJoined(factionId: int) -> bool
```

Whether a faction has joined.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### factionJoinedLastTurn

```
Jihad.factionJoinedLastTurn(factionId: int) -> bool
```

Whether a faction joined during the previous turn.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### isValid

```
Jihad.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### rewardMoney

```
Jihad.rewardMoney(factionId: int) -> int
```

Denari a faction is paid when the jihad succeeds.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `int`

### rewardUnits

```
Jihad.rewardUnits(factionId: int) -> int
```

How many of a faction's units get the experience bonus.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `int`

### setRewardMoney

```
Jihad.setRewardMoney(factionId: int, money: int) -> bool
```

Set the denari reward for a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |
| `money` | `int` |  |

**Returns** `bool`

### setRewardUnits

```
Jihad.setRewardUnits(factionId: int, units: int) -> bool
```

Set how many of a faction's units get the experience bonus.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |
| `units` | `int` |  |

**Returns** `bool`

### start

```
Jihad.start(target: Settlement, timeToJoin: int, caller: Character) -> bool
```

Call a jihad. Refused while one is already running.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Settlement` |  |
| `timeToJoin` | `int` | the join window in turns. |
| `caller` | `Character` | who called it; may be null. |

**Returns** `bool`

### stop

```
Jihad.stop(result: int) -> bool
```

End the running jihad and pay out.

| Parameter | Type | Description |
| --- | --- | --- |
| `result` | `int` | 0 none, 1 success, 2 failure, 3 cancelled. |

**Returns** `bool`
