---
title: "FactionLtgd"
description: "A faction's long-term goal director."
slug: modders/scripting/reference/squirrel/factionltgd
titleCaseHeadings: false
---

A faction's long-term goal director. Held by faction id, so it stays usable outside the calculateLtgd hook.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiFaction` | `FactionAi?`<br />read-only | The AI controller that owns this director. |
| `enemyFreeStrength` | `int`<br />read/write | Enemy military strength in a position to reach us, as of the last assessment. Recomputed each AI turn. |
| `enemyFreeStrengthBalance` | `float`<br />read/write | That strength as a proportion of our own. |
| `faction` | `Faction?`<br />read-only | The faction whose goals this director manages. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `navalStagingRegionId` | `int`<br />read/write | The region the landing force would embark from, or -1. |
| `navalTargetRegionId` | `int`<br />read/write | The region a landing would target, or -1. Writing a non-region is refused. |
| `planningNavalInvasion` | `bool`<br />read/write | Whether the director is planning an overseas landing. |
| `policy` | `int`<br />read/write | 0 intense war, 1 normal war, 2 skirmish, 3 build up, 4 survive. |
| `troopStatus` | `int`<br />read/write | 0 way too few, 1 insufficient, 2 barely adequate, 3 enough. |
| `trustedAllyEnemyMask` | `int`<br />read/write | Bit N is set when faction N is at war with one of our trusted allies. Only the first 32 factions fit; `isTrustedAllyEnemy` is correct past that. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### attitudeTowards

```
FactionLtgd.attitudeTowards(targetFactionId: int) -> FactionAttitude?
```

This faction's whole stance towards one other faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFactionId` | `int` |  |

**Returns** `FactionAttitude?` — null for an id with no row.

### clearAttitudes

```
FactionLtgd.clearAttitudes() -> bool
```

Clear every stance this director holds. The next assessment rebuilds them.

**Returns** `bool` — always true.

### invasionTargetCount

```
FactionLtgd.invasionTargetCount(regionId: int) -> int
```

How many settlements in a region and its neighbours belong to a faction we intend to invade.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionId` | `int` |  |

**Returns** `int`

### invasionTargetPriority

```
FactionLtgd.invasionTargetPriority(regionId: int) -> int
```

The same walk, summing invade priorities; a neighbouring region's settlements count half.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionId` | `int` |  |

**Returns** `int`

### isTrustedAlly

```
FactionLtgd.isTrustedAlly(targetFactionId: int) -> bool
```

Whether a faction is a trusted ally.

| Parameter | Type | Description |
| --- | --- | --- |
| `targetFactionId` | `int` |  |

**Returns** `bool`

### isTrustedAllyEnemy

```
FactionLtgd.isTrustedAllyEnemy(target: Faction) -> bool
```

Whether a faction is at war with one of our trusted allies. Correct past faction 31, unlike the mask.

| Parameter | Type | Description |
| --- | --- | --- |
| `target` | `Faction` |  |

**Returns** `bool`

### isValid

```
FactionLtgd.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### regionBordersOnlyTrusted

```
FactionLtgd.regionBordersOnlyTrusted(regionId: int) -> bool
```

Whether every land neighbour of a region is ours or a trusted ally's.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionId` | `int` |  |

**Returns** `bool`
