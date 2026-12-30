---
title: "BattlefieldEngines"
description: "Every siege engine on the battlefield, crewed or abandoned."
slug: modders/scripting/reference/squirrel/battlefieldengines
titleCaseHeadings: false
---

Every siege engine on the battlefield, crewed or abandoned. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `engineCount` | `int`<br />read-only | How many engines there are. Not writable: it is the length of the engine list, and an engine is a physical object with grid proxies, a crew and a network id. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### engine

```
BattlefieldEngines.engine(index: int) -> SiegeEngine?
```

An engine by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `SiegeEngine?`

### isValid

```
BattlefieldEngines.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
